# Pruebas E2E (Maestro + BrowserStack)

Los casos de uso están en [CASOS_DE_USO.md](./CASOS_DE_USO.md).

```
.maestro/
├── config.yaml            # workspace: incluye usuario/* y propietario/*
├── subflows/              # login, sesión limpia, registro, selector de fecha
├── scripts/datos_unicos.js
├── usuario/U01…U15        # flujos del viajero
└── propietario/P01…P10    # flujos del propietario
```

Los flujos apuntan al build **preview** (`com.memento.stay.preview`). Los
selectores usan `testID` (pestañas, login, registro, chips de preferencias) y los
textos visibles de la app.

## 1. Correr en local

```bash
curl -fsSL "https://get.maestro.mobile.dev" | bash   # instala Maestro
# instala el build preview en el emulador o simulador y luego:
export USER_EMAIL=... USER_PASSWORD=... OWNER_EMAIL=... OWNER_PASSWORD=...
export PLACE_ID=... EVENT_ID=...
pnpm --filter stay e2e                 # tag smoke
pnpm --filter stay e2e:regresion       # todo lo de regresión
maestro test .maestro/usuario/U11_planificador_ia.yaml   # un solo flujo
```

Maestro toma las variables del entorno; también se pueden pasar con `-e CLAVE=valor`.

**Antes de correr la regresión:**

- **Foto de prueba (U16, P12):** los flujos de foto de perfil eligen la primera imagen de la galería, así que el dispositivo necesita al menos una:

  ```bash
  # iOS (simulador)
  xcrun simctl addmedia booted foto.jpg
  # Android (emulador)
  adb push foto.jpg /sdcard/Pictures/ && \
    adb shell am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d file:///sdcard/Pictures/foto.jpg
  ```

- **Una plataforma a la vez:** no corras Android e iOS en paralelo con las mismas cuentas; los flujos del propietario crean y borran datos y se pisan entre sí.

- **Emulador Android:** desactiva el popup "Try out your stylus" de Gboard, que tapa la pantalla al enfocar un campo:
  `adb shell settings put secure stylus_handwriting_enabled 0`

- **Emulador Android con dos versiones de Stay:** si también está la app de producción, Android pregunta con cuál abrir los enlaces `stay://` y fallan U09, U10, U15 y P10. Desactívala mientras corren:
  `adb shell pm disable-user --user 0 com.memento.stay` (y después `adb shell pm enable com.memento.stay`)

- **Idioma:** los flujos buscan los textos en español. Si el emulador está en otro idioma, la app sale en ese idioma y la suite falla desde el primer paso.

## 2. Correr en BrowserStack

```bash
# Android: APK del perfil preview
npx eas-cli@27.5.0 build -p android --profile preview
# iOS: dispositivos reales, .ipa firmado ad-hoc (perfil preview con distribution: internal)
npx eas-cli@27.5.0 build -p ios --profile preview

export BROWSERSTACK_USERNAME=... BROWSERSTACK_ACCESS_KEY=...
export USER_EMAIL=... USER_PASSWORD=... OWNER_EMAIL=... OWNER_PASSWORD=...
./scripts/e2e-browserstack.sh android ./stay-preview.apk smoke
./scripts/e2e-browserstack.sh ios ./stay-preview.ipa regresion
```

El script hace lo siguiente:

1. Empaqueta `.maestro/` dentro de la carpeta padre `stay-e2e/`.
2. Elige los flujos por tag.
3. Sube la app y la suite.
4. Lanza el build con `setEnvVariables`.
5. Espera el resultado: sale con código 1 si falla, así que sirve en CI.

Con `BS_DEVICES="Google Pixel 8-14.0,Samsung Galaxy S23-13.0"` se eligen los dispositivos.

## Notas

- Los flujos `crea-datos` escriben en el backend: córrelos solo contra **staging**.
- U11 llama a Bedrock y puede tardar hasta 2 minutos.
- No se automatizan el login con Google, la cámara o galería ni el selector de
  documentos (P02). Quedan como pruebas manuales.
