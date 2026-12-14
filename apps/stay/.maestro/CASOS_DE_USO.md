# Casos de uso E2E — Stay

Flujos completos que se prueban con **Maestro**, en local o en **BrowserStack App
Automate**. Cada caso tiene su archivo en `usuario/` o `propietario/`.

Convenciones:

- **Pre** = precondición (datos o estado necesarios).
- **Auto** = qué tan automatizable es: ✅ completo · 🟡 parcial (hay un paso
  manual o externo) · ⛔ manual.
- Tags de Maestro: `smoke` (rápidos, en cada PR), `regresion` (todos),
  `crea-datos` (escriben en el backend; correr solo contra staging).

## Datos de prueba (variables de entorno)

| Variable | Uso | Ejemplo |
|---|---|---|
| `USER_EMAIL` / `USER_PASSWORD` | Cuenta con rol **Usuario** y preferencias ya guardadas | `e2e.usuario@stay.test` |
| `OWNER_EMAIL` / `OWNER_PASSWORD` | Cuenta con rol **Propietario** y al menos 1 propiedad | `e2e.propietario@stay.test` |
| `PLACE_ID` | Id de una propiedad que **no** sea del propietario de prueba | `123` |
| `EVENT_ID` | Id de un evento existente | `45` |

Los flujos de registro crean cuentas nuevas con un correo aleatorio
(`e2e+<timestamp>@stay.test`). En Cognito, esa cuenta debe quedar confirmada sin
intervención, o el dominio de prueba debe tener la autoconfirmación habilitada.

---

## Usuario (viajero)

| ID | Caso de uso | Pre | Auto | Tags |
|---|---|---|---|---|
| U01 | Primer arranque: ver el onboarding y llegar al login | App instalada limpia | ✅ | smoke |
| U02 | Registrarse con correo y contraseña | — | ✅ | regresion, crea-datos |
| U03 | Login fallido con credenciales inválidas | — | ✅ | smoke |
| U04 | Usuario nuevo: login → elegir tipo **Usuario** → preferencias → Inicio | Cuenta recién creada (U02) | ✅ | regresion, crea-datos |
| U05 | Login de usuario existente → Inicio | `USER_*` | ✅ | smoke |
| U06 | La sesión persiste al reabrir la app | `USER_*` | ✅ | smoke |
| U07 | Recuperar contraseña: pedir el código | `USER_EMAIL` | 🟡 el código llega por correo | regresion |
| U08 | Explorar: buscar, filtrar por tipo, sin resultados y quitar filtros | `USER_*` | ✅ | regresion |
| U09 | Ver el detalle de un lugar y publicar o editar una reseña | `USER_*`, `PLACE_ID` | ✅ | regresion, crea-datos |
| U10 | Ver el detalle de un evento | `USER_*`, `EVENT_ID` | ✅ | regresion |
| U11 | Generar un itinerario con IA (ubicación simulada en Tuluá) | `USER_*` | ✅ (lento, ~60 s) | regresion |
| U12 | "Planea tu viaje" muestra el último plan y los anteriores, también tras cerrar y reabrir la app (se valida dentro de U11) | U11 | ✅ | regresion |
| U13 | Perfil: cambiar el tema | `USER_*` | ✅ | regresion |
| U13b | Perfil: editar preferencias (precarga las guardadas y vuelve al perfil) | `USER_*` | ✅ | regresion, crea-datos |
| U14 | Abrir Ayuda y soporte desde el perfil | `USER_*` | ✅ | regresion |
| U15 | Cerrar sesión | `USER_*` | ✅ | smoke |
| U16 | Cambiar la foto de perfil desde la galería y eliminarla (la cámara sigue siendo manual) | `USER_*` y una foto en la galería | ✅ | regresion, crea-datos |
| U17 | Login con Google | — | ⛔ OAuth en navegador externo | — |

### Detalle

**U01 — Onboarding inicial.** Con estado limpio, la app muestra 3 slides
("Siguiente", "Siguiente", "Explorar") y termina en el login. Al reabrirla, el
onboarding ya no aparece.

**U02 — Registro.** Login → "¿No tienes una cuenta?" → completar nombre, correo y
contraseña → "Registrarse". El sistema vuelve al login con el aviso *"Cuenta
creada con éxito. Inicia sesión para continuar."* y el correo prellenado.

**U03 — Login inválido.** Con una contraseña incorrecta se muestra un mensaje de
error y se sigue en el login.

**U04 — Onboarding de rol Usuario.** Primer login de una cuenta sin rol →
"¿Cómo quieres usar Stay?" → "Soy usuario" → "Continuar" → "¿Qué te gusta?" →
elegir tres gustos (el mínimo) → "Empezar a viajar con Stay" → pestaña Inicio.

**U05 — Login existente.** Un usuario con rol y preferencias entra directo a
Inicio. Se ven las pestañas Inicio, Explorar, Planea tu viaje y Perfil.

**U06 — Sesión persistente.** Tras el login se cierra la app y se reabre sin
limpiar el estado: entra a Inicio sin pedir credenciales.

**U07 — Recuperar contraseña.** "¿Olvidaste tu contraseña?" → ingresar el correo
→ enviar (Cognito ForgotPassword) → pantalla "Verifica tu correo" con el correo. El paso del código y la nueva
contraseña requiere leer el correo, así que queda manual o necesita un buzón de
pruebas con API (Mailosaur o similar).

**U08 — Explorar.** Buscar un término sin resultados → "Sin resultados" →
"Quitar filtros". Buscar un término común → aparece el recuento de resultados.
Filtrar por "Lugares" y luego por "Eventos".

**U09 — Reseña de lugar.** Abrir `stay://place/<PLACE_ID>` → ver el badge
ALOJAMIENTO → "Opiniones" → tocar 5 estrellas → escribir un comentario →
"Publicar reseña" (o "Guardar cambios" si ya existía) → aviso "Reseña
publicada" o "Reseña actualizada".

**U10 — Detalle de evento.** Abrir `stay://evento/<EVENT_ID>` → ver el badge
EVENTO, Fecha y Horario.

**U11 — Planificador IA.** Con la ubicación simulada en Tuluá: Planea tu viaje →
"CREAR MI PLAN" (o "CREAR UN NUEVO PLAN") → "Crear mi plan" → esperar a
"TU ITINERARIO" → se ven las paradas, "Abrir en Maps" y "Compartir" → "Ver otro
plan" → ventana con los gustos marcados → "Crear otro plan" → plan con lugares nuevos.

**U12 — Último plan.** En "Planea tu viaje" se ve "TU ÚLTIMO PLAN" con paradas,
hora de inicio y km a pie, y debajo "PLANES ANTERIORES" (hasta 20 en total).

**U13 — Preferencias y tema.** Perfil → "Editar preferencias" → "Edita tus
intereses" con las guardadas ya marcadas → cambiar un gusto → "Guardar
cambios" → volver al perfil. En Apariencia: Claro → Oscuro →
Sistema.

**U14 — Soporte.** Perfil → "Ayuda y soporte" → se ve el buzón de tickets.

**U15 — Cerrar sesión.** Perfil → "Cerrar sesión" → confirmar en la alerta →
login.

---

## Propietario

| ID | Caso de uso | Pre | Auto | Tags |
|---|---|---|---|---|
| P01 | Registro de propietario: ayuda de tipos de cuenta → tipo **Propietario** → verificación (sin documentos pide subirlos) → "Completar más tarde" → Dashboard | Cuenta nueva (U02) | ✅ | regresion, crea-datos |
| P02 | Subir NIT y cédula en la verificación | Cuenta nueva | ⛔ selector de archivos nativo | — |
| P03 | Login de propietario → Dashboard con métricas | `OWNER_*` | ✅ | smoke |
| P04 | Crear una propiedad con validación de campos obligatorios | `OWNER_*` | ✅ | regresion, crea-datos |
| P05 | Editar una propiedad | P04 | ✅ | regresion, crea-datos |
| P06 | Crear un evento asociado a una propiedad | P04 | ✅ | regresion, crea-datos |
| P07 | Ver el detalle de un evento, editarlo y eliminarlo con confirmación | P06 | ✅ | regresion, crea-datos |
| P08 | Eliminar una propiedad con confirmación | P04 | ✅ | regresion, crea-datos |
| P09 | Reseñas: buscar entre propiedades y eventos y ver "Mis Calificaciones" | `OWNER_*` | ✅ | regresion |
| P10 | Perfil del propietario: accesos de "Mi negocio" y cerrar sesión | `OWNER_*` | ✅ | smoke |
| P11 | Crear evento sin propiedades → pide crear una propiedad primero | Propietario sin propiedades (P01) | ✅ | regresion, crea-datos |
| P12 | Cambiar la foto de perfil del propietario desde la galería y eliminarla | `OWNER_*` y una foto en la galería | ✅ | regresion, crea-datos |
| P13 | Perfil del propietario: estado real de NIT y cédula, editar el nombre, correo no editable, Atrás vuelve al perfil (Android) y "Explorar Stay" | `OWNER_*` | ✅ | regresion, crea-datos |

> P04 → P05 → P06 → P07 → P08 forman **un solo flujo encadenado**
> (`propietario/P04-P08_ciclo_propiedad_evento.yaml`). Así cada corrida crea sus
> propios datos con un nombre único y los borra al final, sin dejar basura en
> staging.

### Detalle

**P01 — Alta de propietario.** Primer login de una cuenta sin rol → "Soy
propietario" → "Continuar" → "Verifica tu negocio" → "Completar más tarde" →
Dashboard. En este paso P11 debe funcionar: en Eventos → "Crear Evento" aparece
"Primero registra una propiedad".

**P03 — Dashboard.** Se ven el panel de control y las pestañas Dashboard,
Propiedades, Eventos, Reseñas y Perfil.

**P04 — Crear propiedad.** Propiedades → "Crear" → tocar "Crear Propiedad" con el
formulario vacío → errores *"El nombre es obligatorio."* y *"La dirección es
obligatoria."* → completar nombre (único), dirección y descripción → "Crear
Propiedad" → la propiedad aparece en el detalle o en el listado.

**P05 — Editar propiedad.** Detalle → "Editar" → cambiar la descripción →
"Guardar cambios".

**P06 — Crear evento.** Detalle de la propiedad → "+ Crear Evento aquí" (la sede
viene preasociada) → nombre, fecha y hora de inicio y fin → "Crear Evento" →
"Detalle Evento".

**P07 — Eliminar evento.** "Detalle Evento" → "Eliminar" → modal "¿Eliminar este
evento?" → "Sí, Eliminar Evento" → el evento desaparece del listado.

**P08 — Eliminar propiedad.** Listado → buscar la propiedad → "Eliminar <nombre>"
→ alerta "Eliminar propiedad" → "Eliminar".

**P09 — Reseñas.** Pestaña Reseñas → buscar → secciones "Propiedades
encontradas" y "Eventos asociados" → pestaña "Mis Calificaciones".

**P10 — Perfil.** "Mis propiedades", "Mis eventos" y "Mis calificaciones y
reseñas" navegan a su pestaña → "Cerrar sesión" → confirmar → login.

---

## Reglas de negocio transversales que cubren los flujos

- **Enrutado por rol** (U04, U05, P01, P03): sin rol → selección de cuenta;
  Usuario → preferencias o Inicio; Propietario → Dashboard.
- **Un propietario no califica lo suyo**: el formulario de reseña muestra *"No
  puedes calificar tus propias propiedades."* Se puede añadir un caso abriendo
  una propiedad propia con la cuenta `OWNER_*`.
- **Errores de red**: las pantallas muestran "Reintentar". En BrowserStack se
  puede simular con su *network throttling* (perfil "offline").
