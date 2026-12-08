# Diseño — Estado del proyecto Stay

> Documento de diseño **retrospectivo**: describe la arquitectura tal como quedó
> implementada. Acompaña a `requirements.md` y `tasks.md`.

## Visión general

Stay es una app de turismo/experiencias (negocios de Tuluá) con dos roles:
**Usuario** y **Propietario**. El frontend es un monorepo pnpm + Turbo con una
app Expo (`apps/stay`) y paquetes compartidos. El backend es serverless
(Lambdas Node.js + Sequelize sobre PostgreSQL/RDS), con Cognito para identidad y
S3 para archivos. La autenticación y el perfil del usuario fluyen por un store
global que es la fuente única de verdad en el cliente.

## Arquitectura del monorepo (frontend)

```
apps/stay                 App Expo (expo-router, tabs usuario + tabs propietario)
packages/
  auth                    API de auth, Google, componentes de login/registro
  store                   authStore (Zustand + persist) — fuente única de sesión
  query                   cliente HTTP (axios) con interceptor de token
  styles                  paletas duales + factories de estilo (createXStyles)
  theme                   ThemeProvider, useTheme, useThemedStyles, themeStore
  ui                      componentes base (Text, Input, Button, ...)
```

### Fuente única de verdad: authStore
- `@stay/store/authStore` (Zustand + `persist`) guarda `usuario`, `tokens`,
  `isAuthenticated`, `hydrated`.
- Persistencia segura: motor personalizado que usa `expo-secure-store` y cae a
  `AsyncStorage` (web o si excede tamaño). Clave `stay.auth`.
- Acciones relevantes: `setSession`, `setUsuario`, `logout`, y
  **`setFotoPerfil(url)`** (actualiza solo la foto y persiste).
- Cualquier componente que muestre datos del usuario (avatar, saludo) lee de
  aquí, de modo que un cambio se propaga a toda la app sin recargar.

## Autenticación

- **Correo/contraseña**: `POST /auth/login` autentica en Cognito
  (`ADMIN_USER_PASSWORD_AUTH`) y resuelve el perfil en RDS (rol derivado por
  herencia de tablas: `propietario` → Propietario, `cliente` → Usuario, ninguno
  → null).
- **Google**: `@stay/auth/google` ejecuta OAuth + PKCE contra la Hosted UI de
  Cognito; el idToken resultante se envía a `POST /auth/google`, que resuelve o
  crea el perfil en RDS. Al crear la cuenta se toma el claim `picture` como
  avatar inicial.
- **Enrutado por rol**: `apps/stay/app/_layout.tsx` observa `isAuthenticated`,
  `hasSeenOnboarding` y el rol para redirigir a `(tabs)` o `(owner)/(tabs)` sin
  bucles. Rutas de onboarding post-login exigen sesión.

## Foto de perfil / avatar (end-to-end)

### Modelo de datos
- Tabla `usuario`, columna **`foto_perfil` VARCHAR(500)** nullable
  (migración `002_usuario_foto_perfil.sql`). Reutilizada por ambos roles (DRY).
- El campo admite dos tipos de valor en la **misma** columna:
  - URL absoluta `http(s)://…` → foto pública de Google; se usa tal cual.
  - *key* de S3 `avatares/<sub>/archivo.jpg` → vive en bucket privado; se sirve
    firmada.

### Servido seguro (helper `_shared/s3.js → signAvatarGetUrl`)
- Si `foto_perfil` es `null` → devuelve `null`.
- Si empieza por `http` → la devuelve directa.
- Si es una key → firma una **URL GET temporal** (expira ~1h) contra el bucket
  privado `stay-propietarios-docs-*`.
- Los endpoints `login`, `register`, `google`, `update-user` y `get-user-by-id`
  devuelven `foto_perfil` ya resuelto a URL lista para pintar.

### Subida (flujo)
```
Perfil → tap avatar → AvatarOptionsModal
  → useAvatarUpload:
     permiso on-demand (cámara/galería)
     → expo-image-picker (editar, aspecto 1:1, calidad 0.8)
     → validar <=5MB y jpeg/png
     → POST /auth/upload-url (tipo 'avatar') → { uploadUrl, key }
     → PUT binario a S3 (expo-file-system)
     → PUT /usuarios/{id} { foto_perfil: key }  (endpoint de actualización)
     → respuesta trae URL firmada → authStore.setFotoPerfil(url)
```

### Componentes de UI
- **`UserAvatar`** (`apps/stay/components/UserAvatar.tsx`): lee `foto_perfil` y
  `nombre` del authStore. Prioridad: imagen (`expo-image`) → iniciales → icono.
  Resetea el estado de error cuando cambia la URL. Recibe `size`,
  `backgroundColor`, `foregroundColor` para servir a paletas de usuario y
  propietario.
- **`AvatarOptionsModal`**: hoja inferior neutra al tema (recibe colores por
  props) con tomar/elegir/eliminar; delega la lógica a `useAvatarUpload`.
- **`useAvatarUpload`**: encapsula permisos, picker, validación, subida,
  actualización y sincronización del store.

### Backend — endpoints y permisos
- `POST /auth/upload-url`: acepta `tipo: 'avatar'` (solo jpg/png), genera key
  `avatares/<sub|uuid>/avatar-<ts>.<ext>` y firma una URL PUT.
- `PUT /usuarios/{id}` (`update-user`): acepta `foto_perfil` (key para
  establecer, `null` para eliminar); valida ≤500 chars; responde con la URL
  firmada.
- `GET /usuarios/{id}` (`get-user-by-id`): devuelve el usuario con la foto
  firmada.
- IAM: la policy `stay-auth-s3-docs-dev` (GetObject + PutObject) está adjunta a
  los roles que firman/suben (auth/* y users/update-user, users/get-user-by-id).

## Theming (modo claro/oscuro)

- **`@stay/styles/colors`**: paletas duales (`colors`/`colorsDark`,
  `ownerColors`/`ownerColorsDark`) con el mismo set de claves por variante;
  `getPalette(scheme)` devuelve `{ colors, ownerColors }`.
- **Factories**: cada feature expone `createXStyles(p: Palette)` que construye
  el `StyleSheet` a partir de la paleta. `@stay/styles` además re-exporta
  variantes estáticas precompiladas en **oscuro** (`homeStyles`, `ownerStyles`,
  …) como capa de compatibilidad temporal.
- **`@stay/theme`**: `ThemeProvider` resuelve el scheme efectivo
  (preferencia persistida en `themeStore` o el del sistema), `useTheme()` expone
  `palette/scheme/mode/setMode`, y `useThemedStyles(factory)` memoiza el estilo
  para la paleta activa.
- **Patrón de pantalla con theming**: importar la factory + `useThemedStyles`,
  obtener `palette` con `useTheme`, y derivar colores locales de `palette.colors`
  / `palette.ownerColors`. Las pantallas que aún importan las variantes estáticas
  quedan "congeladas" en oscuro (deuda listada en tasks.md).

## Plataforma (Expo SDK 58)

- Upgrade integrado: `expo ~58`, `react-native 0.88`, `expo-router ~58`,
  `react 19.3`. `pnpm-lock.yaml` regenerado; overrides de React/RN a nivel raíz.
- Ajustes de tipos por el upgrade:
  - `packages/ui`: componentes `forwardRef` tipados con
    `ComponentRef<typeof RNComp>` y anotación explícita
    `ForwardRefExoticComponent<Props & RefAttributes<Ref>>` para evitar TS2742
    (tipo no portable por la ruta interna de RN).
  - Layouts: `<Tabs>`/`<Stack>` reciben `id={undefined}` (requisito de tipos de
    expo-router 58).
  - `MapaRuta`: `react-native-webview` re-tipado localmente (sus overloads son
    incompatibles con los tipos de React 19).
- Verificación: `turbo run check-types` en verde (6/6) y bundle iOS generado sin
  errores.

## Catálogo de negocios

- `propiedad` ya tiene `foto` (VARCHAR 500). El endpoint `GET /propiedad`
  devuelve las ~5.168 propiedades.
- Las categorías viven en `negocio_vector` (`categoria`, `ciudad`, `barrio`,
  lat/lon, embeddings), unible a `propiedad` por `nombre`.
- Estado actual: `foto` poblado con un placeholder genérico idéntico para todas.
  El poblado con imágenes representativas/reales queda pendiente (tasks.md). Dos
  estrategias evaluadas: por categoría (gratis, cobertura total) y Google Places
  vía GCP (fotos reales, cobertura parcial y con consideraciones de costo y
  licencia) — recomendado: categoría primero, Places selectivo después.

## Recuperación de contraseña

Flujo en tres pantallas bajo `app/auth/`: `forgot-password` (pide correo) →
`verify-code` (introduce el código) → `reset-password` (nueva contraseña con la
política de Cognito). Es un flujo de UI sobre los mecanismos de Cognito.

## Preferencias / intereses

- `utils/preferencias` (`api.ts`, `hooks.ts`, `sampling.ts`): `useCategorias`,
  `useCategoriasOrdenadas(userId)`, `usePreferencias(userId)`,
  `useSavePreferencias(userId)`.
- Las preferencias del usuario ordenan las categorías mostradas en Inicio y
  Explorar. Pantalla dedicada en `app/preferencias/`.

## Planificador de itinerarios (agente IA)

- API separada: `POST /agente/itinerario` (`EXPO_PUBLIC_AGENT_URL`), implementada
  con Strands + Amazon Nova en Bedrock. Capa cliente en `utils/agente`
  (`api.ts`, `hooks.ts` → `useGenerarItinerario`).
- Usa la ubicación real del dispositivo (`utils/location/useCurrentLocation`,
  permiso `expo-location` on-demand).
- La respuesta (`ItinerarioResult`) trae ciudad, paradas ordenadas (hora,
  categoría, calificación, distancias, lat/lon), texto y métricas.
- `app/agente` renderiza el plan y el mapa de ruta (`MapaRuta`, Leaflet dentro de
  un WebView). "Planea un viaje" (`(tabs)/trips`) muestra el resumen del último
  itinerario (cacheado por React Query) y enlaza al agente.

## Gestión de propietario (CRUD)

- Propiedades: `(owner)/(tabs)/propiedades` (listado), `(owner)/propiedades/crear`
  y `(owner)/propiedades/[id]` (detalle con reseñas y eventos próximos). Vista de
  datos vía `hooks/owner/useMisPropiedadesView`.
- Eventos: `(owner)/(tabs)/eventos`, `(owner)/eventos/crear` y
  `(owner)/eventos/[id]`. Formulario con `hooks/owner/useEventoForm`, asociación a
  sedes (propiedad-evento) y mutaciones crear/actualizar/eliminar. Vista con
  `useMisEventosView`.
- Dashboard: `hooks/owner/useOwnerDashboardView` agrega métricas del panel.

## Calificaciones y reseñas

- `@stay/api` cubre `calificacion`, `propiedad-calificacion`, `evento-calificacion`.
- `hooks/useCalificar` crea/actualiza/elimina la calificación del usuario sobre
  una propiedad o evento. El promedio y el conteo se recalculan en el backend y
  se reflejan en tarjetas y detalles (`calificacion_promedio`,
  `total_calificaciones` en `propiedad`).

## Explorar / búsqueda

- `hooks/useBusqueda`: búsqueda normalizada (sin tildes, independiente del orden
  de palabras) con debounce, filtro por tipo (todo/lugar/evento) y por categoría,
  paginación por bloques ("Mostrar más") y anuncios de accesibilidad del recuento.

## Verificación de propietario (onboarding)

- `app/onboarding/verificacion-propietario`: sube NIT/cédula (PDF o imagen) a S3
  con `POST /auth/upload-url` (tipos `nit`/`cedula`), luego asigna el rol con
  `POST /auth/rol` incluyendo las keys. Reutiliza el mismo mecanismo de subida
  que el avatar (`subirArchivoS3`).

## Asociaciones de dominio

- **propiedad-evento**: qué eventos ocurren en qué sedes del propietario.
- **cliente-propiedad / evento-calificacion**: vínculos de usuario con contenido.
  Expuestos en `@stay/api/asociaciones`.

## Premium y Soporte

- `app/premium`: planes y beneficios (presentación; sin pasarela de pago).
- `app/support`: tickets de ayuda con búsqueda y filtros por estado
  (`TicketRow`, datos mock por ahora).

## Decisiones clave

- `foto_perfil` en `usuario` (no duplicada en cliente/propietario): DRY, sirve a
  ambos roles.
- Mismo campo para URL de Google y key de S3; el backend normaliza al servir.
- Bucket privado + URL firmada (Opción A), en vez de hacer públicas las fotos o
  montar CloudFront: mantiene la postura de seguridad sin infraestructura nueva.
- Avatar desde el authStore (fuente única): un cambio se refleja en toda la app
  sin tocar cada pantalla.
- En el merge del SDK 58 se tomó la base funcional de greeko (API real) y se le
  re-aplicó el theming propio, conservando ambos trabajos.

## Riesgos / limitaciones conocidas

- Sincronización del avatar **entre dispositivos**: el layout no re-consulta el
  perfil al arrancar; en el mismo dispositivo/sesión se actualiza al instante,
  pero otro dispositivo con sesión ya persistida no ve el cambio hasta re-login.
- 7 pantallas sin theming (ver tasks.md) → se ven en oscuro aunque se elija claro.
- Catálogo con placeholder único hasta poblar `foto`.
- `react-native` aparece duplicado en el árbol de pnpm por pins de metro
  desalineados; mitigado con anotaciones de tipo, no con dedup.
