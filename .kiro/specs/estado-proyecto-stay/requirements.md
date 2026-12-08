# Requisitos — Estado del proyecto Stay

> Spec **retrospectivo**: documenta lo construido en el monorepo `stay-front`
> (app de turismo/experiencias en Tuluá) durante el ciclo de trabajo reciente.
> Cubre: autenticación y roles, foto de perfil/avatar, modo claro (theming),
> integración del upgrade de plataforma (SDK 58) y datos reales del catálogo.
>
> Estado de cada requisito: ✅ implementado · 🟡 parcial · ⬜ pendiente.

## Glosario

- **authStore**: store global (Zustand + persist) que es la fuente única de la
  sesión y los datos del usuario autenticado.
- **foto_perfil**: columna de la tabla `usuario` que guarda, en el mismo campo,
  una URL directa (Google) o una *key* de S3 (foto subida por el usuario).
- **Theming**: sistema de modo claro/oscuro basado en `@stay/theme` + factories
  de estilo en `@stay/styles`.

---

## Requisito 1 — Autenticación y persistencia de sesión ✅

**Historia:** Como usuario, quiero iniciar sesión (correo/contraseña o Google) y
que mi sesión persista, para no volver a autenticarme en cada apertura.

### Criterios de aceptación
1. CUANDO el usuario envía correo y contraseña válidos ENTONCES el sistema DEBE
   autenticar contra Cognito y devolver tokens + el perfil de negocio (RDS).
2. CUANDO el usuario inicia sesión con Google ENTONCES el sistema DEBE usar la
   Hosted UI de Cognito (OAuth + PKCE) y resolver el rol real desde RDS.
3. CUANDO el login es exitoso ENTONCES la sesión DEBE persistirse de forma segura
   (expo-secure-store con fallback a AsyncStorage) bajo la clave `stay.auth`.
4. CUANDO la app arranca con una sesión persistida ENTONCES el usuario DEBE
   quedar autenticado sin volver a iniciar sesión.
5. CUANDO el usuario no tiene rol asignado ENTONCES el sistema DEBE llevarlo al
   flujo de selección de cuenta antes de la app principal.

## Requisito 2 — Enrutado por rol ✅

**Historia:** Como usuario o propietario, quiero entrar a la interfaz que
corresponde a mi rol.

### Criterios de aceptación
1. CUANDO un usuario con rol `Usuario` inicia sesión ENTONCES el sistema DEBE
   dirigirlo a las tabs de usuario (`(tabs)`).
2. CUANDO un usuario con rol `Propietario` inicia sesión ENTONCES el sistema DEBE
   dirigirlo a las tabs de propietario (`(owner)/(tabs)`).
3. CUANDO cambia el estado de sesión/rol ENTONCES el layout raíz DEBE redirigir
   sin provocar bucles de navegación.

## Requisito 3 — Avatar consistente con foto de perfil ✅

**Historia:** Como usuario, quiero que mi avatar (foto o iniciales) se vea igual
en todas las pantallas y se actualice en toda la app sin reiniciar sesión.

### Criterios de aceptación
1. CUANDO el usuario no tiene foto ENTONCES el avatar DEBE mostrar las iniciales
   de su nombre (p. ej. "Juan Hoyos" → "JH").
2. CUANDO el usuario no tiene foto ni nombre ENTONCES el avatar DEBE mostrar un
   icono genérico como último recurso.
3. CUANDO el usuario tiene `foto_perfil` ENTONCES el avatar DEBE mostrar la
   imagen (con `expo-image`), cayendo a iniciales si la imagen falla.
4. CUANDO el avatar se renderiza en cualquier pantalla ENTONCES DEBE leer la foto
   y el nombre del **authStore** (fuente única), sin estado duplicado por pantalla.
5. CUANDO el usuario cambia o elimina su foto ENTONCES el cambio DEBE reflejarse
   en todas las ubicaciones del avatar sin cerrar sesión.

## Requisito 4 — Gestión de la foto de perfil (subir / eliminar) ✅

**Historia:** Como usuario, quiero tomar o elegir una foto de perfil y poder
eliminarla, gestionándola desde mi perfil.

### Criterios de aceptación
1. CUANDO el usuario toca su avatar en el perfil ENTONCES el sistema DEBE abrir
   un modal con opciones: tomar foto, elegir de la galería y (si tiene foto)
   eliminar.
2. CUANDO el usuario elige tomar/seleccionar foto ENTONCES el sistema DEBE pedir
   el permiso correspondiente **en el momento de usarlo**, no al abrir la app.
3. SI la imagen supera 5 MB ENTONCES el sistema DEBE rechazarla con un aviso.
4. SI el formato no es JPG o PNG ENTONCES el sistema DEBE rechazarlo con un aviso.
5. CUANDO la imagen es válida ENTONCES el sistema DEBE subirla a S3, guardar su
   *key* en el usuario (endpoint de actualización, no de creación) y sincronizar
   el authStore con la URL resultante.
6. CUANDO el usuario elimina la foto ENTONCES el sistema DEBE poner `foto_perfil`
   en `null` y el avatar DEBE volver a las iniciales.
7. CUANDO el usuario se registra con Google ENTONCES el sistema DEBE aprovechar
   la foto pública de Google como avatar inicial.

## Requisito 5 — Almacenamiento y servido seguro de la foto ✅

**Historia:** Como responsable del sistema, quiero que las fotos vivan en un
bucket privado y se sirvan de forma segura.

### Criterios de aceptación
1. CUANDO una foto se sube a S3 ENTONCES DEBE guardarse en el bucket privado de
   documentos bajo el prefijo `avatares/<sub>/`.
2. CUANDO el backend devuelve `foto_perfil` ENTONCES DEBE entregar una URL lista
   para pintar: directa si es una URL `http` (Google), o una URL GET **firmada**
   (temporal) si es una *key* de S3.
3. CUANDO una Lambda necesita firmar una URL de lectura ENTONCES su rol de
   ejecución DEBE tener permiso `s3:GetObject` sobre el bucket.
4. EN NINGÚN CASO el bucket DEBE exponerse con acceso público.

## Requisito 6 — Permisos de cámara y galería (iOS/Android) ✅

### Criterios de aceptación
1. CUANDO la app se configura ENTONCES DEBE declarar los permisos de cámara y
   fotos con textos acordes a la app (foto de perfil y documentos).
2. CUANDO el usuario invoca la funcionalidad ENTONCES el permiso DEBE solicitarse
   bajo demanda; si fue denegado de forma permanente, DEBE ofrecerse abrir
   ajustes del sistema.

## Requisito 7 — Modo claro / oscuro (theming) 🟡

**Historia:** Como usuario, quiero poder usar la app en modo claro u oscuro y que
toda la interfaz respete mi elección.

### Criterios de aceptación
1. CUANDO el usuario elige claro, oscuro o sistema ENTONCES la preferencia DEBE
   persistir y aplicarse globalmente.
2. CUANDO una pantalla se renderiza ENTONCES sus colores DEBEN derivarse de la
   paleta activa vía `useThemedStyles`/`useTheme` (no de estilos estáticos).
3. EL modo oscuro DEBE permanecer visualmente idéntico al diseño previo.
4. 🟡 PENDIENTE: algunas pantallas heredadas del upgrade (dashboard y gestión de
   propietario, agente, detalle de evento) aún usan estilos estáticos y no
   reaccionan al modo claro (ver tasks.md).

## Requisito 8 — Dashboards y pantallas principales con datos reales ✅

### Criterios de aceptación
1. CUANDO el usuario entra a Inicio ENTONCES DEBE ver un saludo con su nombre,
   buscador, categorías ordenadas por sus preferencias, eventos y alojamientos
   obtenidos de la API.
2. CUANDO el propietario entra a su panel ENTONCES DEBE ver un saludo dinámico y
   sus propiedades/eventos/reseñas desde la API.
3. CUANDO el usuario entra a "Planea un viaje" ENTONCES DEBE poder acceder al
   planificador IA y ver su último itinerario.
4. CUANDO una imagen de lugar/evento no está disponible ENTONCES DEBE mostrarse
   un respaldo visual (sin recuadros vacíos).

## Requisito 9 — Plataforma y compatibilidad (Expo SDK 58) ✅

### Criterios de aceptación
1. EL monorepo DEBE compilar con Expo SDK 58 / React Native 0.88 / expo-router 58
   / React 19.3.
2. CUANDO se ejecuta la verificación de tipos ENTONCES `turbo run check-types`
   DEBE pasar en todos los paquetes.
3. CUANDO se solicita el bundle de la app ENTONCES DEBE generarse sin errores.
4. EL avatar basado en iniciales DEBE seguir siendo el comportamiento por defecto
   tras el upgrade.

## Requisito 10 — Catálogo de negocios y sus imágenes 🟡

### Criterios de aceptación
1. LA tabla `propiedad` DEBE disponer de un campo `foto` (ya existe, VARCHAR 500).
2. 🟡 PENDIENTE: hoy las ~5.168 propiedades comparten un placeholder genérico; se
   requiere poblar `foto` con imágenes representativas (por categoría y/o reales
   vía proveedor externo) manteniendo cobertura total (ver tasks.md).

## Requisito 11 — Recuperación de contraseña ✅

**Historia:** Como usuario que olvidó su contraseña, quiero restablecerla con un
código enviado a mi correo.

### Criterios de aceptación
1. CUANDO el usuario pide recuperar su contraseña ENTONCES el sistema DEBE
   solicitar el correo e iniciar el flujo de código (forgot-password).
2. CUANDO el usuario recibe el código ENTONCES el sistema DEBE permitir
   introducirlo y validarlo (verify-code).
3. CUANDO el código es válido ENTONCES el sistema DEBE permitir fijar una nueva
   contraseña (reset-password) con la política de seguridad vigente.

## Requisito 12 — Preferencias / intereses del usuario ✅

**Historia:** Como usuario, quiero elegir mis intereses para que la app priorice
las categorías y contenidos relevantes.

### Criterios de aceptación
1. CUANDO el usuario entra a preferencias ENTONCES el sistema DEBE listar las
   categorías disponibles y permitir seleccionar sus intereses.
2. CUANDO el usuario guarda preferencias ENTONCES el sistema DEBE persistirlas
   asociadas a su id de usuario.
3. CUANDO se muestran categorías en Inicio/Explorar ENTONCES DEBEN ordenarse
   según las preferencias del usuario (`useCategoriasOrdenadas`).
4. CUANDO el usuario no tiene preferencias ENTONCES el sistema DEBE funcionar con
   un orden por defecto sin bloquear la experiencia.

## Requisito 13 — Planificador de itinerarios con IA (agente) ✅

**Historia:** Como usuario, quiero que un agente me arme un itinerario de lugares
cercanos según mis gustos.

### Criterios de aceptación
1. CUANDO el usuario solicita un plan ENTONCES el sistema DEBE llamar al endpoint
   del agente (`POST /agente/itinerario`, Strands + Nova en Bedrock) con su
   consulta y ubicación.
2. CUANDO se requiere la ubicación ENTONCES el sistema DEBE pedir el permiso de
   localización bajo demanda y usar la posición actual.
3. CUANDO el agente responde ENTONCES el sistema DEBE mostrar el itinerario
   (paradas ordenadas con hora, categoría, distancia) y un mapa de la ruta.
4. CUANDO existe un itinerario generado ENTONCES "Planea un viaje" DEBE mostrar
   su resumen y permitir regenerarlo.
5. SI el agente falla o no hay resultados ENTONCES el sistema DEBE mostrar un
   estado claro sin romper la pantalla.

## Requisito 14 — Gestión de propiedades del propietario ✅

**Historia:** Como propietario, quiero administrar mis propiedades.

### Criterios de aceptación
1. CUANDO el propietario entra a propiedades ENTONCES el sistema DEBE listar sus
   propiedades desde la API (`useMisPropiedadesView`).
2. CUANDO el propietario crea una propiedad ENTONCES el sistema DEBE validar los
   campos y persistirla.
3. CUANDO el propietario abre el detalle de una propiedad ENTONCES el sistema
   DEBE mostrar su información, reseñas y eventos próximos.

## Requisito 15 — Gestión de eventos del propietario ✅

**Historia:** Como propietario, quiero crear y administrar eventos y vincularlos
a mis sedes.

### Criterios de aceptación
1. CUANDO el propietario lista eventos ENTONCES el sistema DEBE mostrar sus
   eventos desde la API (`useMisEventosView`).
2. CUANDO el propietario crea o edita un evento ENTONCES el sistema DEBE
   gestionar el formulario (`useEventoForm`), permitir asociar sedes
   (propiedad-evento) y persistir vía crear/actualizar.
3. CUANDO el propietario abre el detalle de un evento ENTONCES el sistema DEBE
   mostrarlo y permitir eliminarlo con confirmación.

## Requisito 16 — Calificaciones y reseñas ✅

**Historia:** Como usuario, quiero calificar y reseñar lugares y eventos.

### Criterios de aceptación
1. CUANDO el usuario califica una propiedad o evento ENTONCES el sistema DEBE
   crear/actualizar la calificación (`propiedad-calificacion` /
   `evento-calificacion`).
2. CUANDO se muestran propiedades/eventos ENTONCES el sistema DEBE reflejar el
   promedio y el número de calificaciones.
3. CUANDO el usuario elimina su calificación ENTONCES el promedio y el conteo
   DEBEN recalcularse.

## Requisito 17 — Explorar y buscar ✅

**Historia:** Como usuario, quiero buscar y filtrar lugares y eventos.

### Criterios de aceptación
1. CUANDO el usuario escribe en Explorar ENTONCES el sistema DEBE buscar sin
   importar tildes ni orden de palabras (`useBusqueda`), con debounce.
2. CUANDO el usuario filtra por tipo (todo/lugar/evento) o categoría ENTONCES los
   resultados DEBEN ajustarse en consecuencia.
3. CUANDO hay muchos resultados ENTONCES el sistema DEBE mostrarlos por bloques
   con "Mostrar más" (sin scroll infinito).
4. CUANDO cambia el recuento ENTONCES DEBE anunciarse para lectores de pantalla.

## Requisito 18 — Verificación de propietario (onboarding) ✅

**Historia:** Como nuevo propietario, quiero subir mis documentos (NIT/cédula)
para verificar mi cuenta.

### Criterios de aceptación
1. CUANDO el usuario elige el rol propietario ENTONCES el sistema DEBE pedir los
   documentos y permitir subirlos (PDF/imagen) a S3 mediante URL prefirmada.
2. CUANDO los documentos se suben ENTONCES el sistema DEBE asignar el rol
   Propietario (`/auth/rol`) con las keys de los documentos.
3. SI un archivo supera el límite o no tiene formato válido ENTONCES el sistema
   DEBE rechazarlo con un aviso.

## Requisito 19 — Premium y Soporte ✅

### Criterios de aceptación
1. CUANDO el usuario entra a Premium ENTONCES el sistema DEBE mostrar los planes
   y sus beneficios (contenido de presentación; sin pasarela de pago aún).
2. CUANDO el usuario entra a Soporte ENTONCES el sistema DEBE mostrar sus tickets
   con búsqueda y filtros por estado.

---

## Fuera de alcance (de este ciclo)

- Refresco de token (rotación automática de sesión).
- Sincronización del avatar entre **dispositivos** distintos sin re-login.
- Poblado definitivo de fotos reales del catálogo.
- Paginación real en el endpoint de propiedades.
