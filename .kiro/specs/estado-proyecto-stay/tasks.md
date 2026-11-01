# Tareas — Estado del proyecto Stay

> Plan de implementación **retrospectivo**. Las casillas marcadas `[x]`
> corresponden a trabajo ya realizado en este ciclo; las `[ ]` son el pendiente
> conocido. Cada tarea referencia los requisitos de `requirements.md`.

## Autenticación y sesión

- [x] 1. Login correo/contraseña contra Cognito + perfil desde RDS (_Req 1_)
- [x] 2. Login con Google (Hosted UI + PKCE) y resolución de rol real (_Req 1, 2_)
- [x] 3. Persistencia segura de sesión (expo-secure-store + fallback) (_Req 1_)
- [x] 4. Rehidratación de sesión al arrancar la app (_Req 1_)
- [x] 5. Enrutado por rol en el layout raíz sin bucles (_Req 2_)
- [x] 6. Enlaces "Regístrate" / "Inicia sesión" en negrita (_Req 1_)
- [x] 7. Copy de login orientado a turismo ("Tu próximo viaje empieza aquí") (_Req 1_)
- [ ] 8. Refresco/rotación automática de token (fuera de alcance de este ciclo) (_Req 1_)

## Foto de perfil / avatar — backend

- [x] 9. Migración `002`: columna `usuario.foto_perfil` (VARCHAR 500) (_Req 5, 3_)
- [x] 10. Modelos Sequelize (`User`, `authModels`) con `foto_perfil` (_Req 5_)
- [x] 11. Helper `_shared/s3.js` `signAvatarGetUrl` (directa vs firmada) (_Req 5_)
- [x] 12. `upload-url` acepta `tipo: 'avatar'` y key en `avatares/` (_Req 4, 5_)
- [x] 13. `update-user` acepta/elimina `foto_perfil` y devuelve URL firmada (_Req 4, 5_)
- [x] 14. `get-user-by-id` devuelve `foto_perfil` firmada (_Req 5_)
- [x] 15. `login`/`register`/`google` resuelven `foto_perfil` a URL lista (_Req 3, 5_)
- [x] 16. `google` toma el claim `picture` al crear la cuenta (_Req 4_)
- [x] 17. Policy S3 (GetObject) adjunta a roles que firman (_Req 5_)
- [x] 18. Despliegue quirúrgico de las Lambdas afectadas (_Req 5_)
- [x] 19. Verificación end-to-end con curl (upload → update → GET firmado) (_Req 4, 5_)

## Foto de perfil / avatar — frontend

- [x] 20. Tipo `Usuario.foto_perfil` + `actualizarUsuario` + `subirAvatar` en `@stay/auth` (_Req 4_)
- [x] 21. Acción `setFotoPerfil` en authStore (sync global) (_Req 3_)
- [x] 22. Componente `UserAvatar` (imagen → iniciales → icono) con `expo-image` (_Req 3_)
- [x] 23. `AvatarOptionsModal` (tomar/elegir/eliminar), neutro al tema (_Req 4_)
- [x] 24. `useAvatarUpload` (permisos on-demand, validación 5MB/formato, subida) (_Req 4, 6_)
- [x] 25. Avatar integrado en home, viajes, headers y perfiles (usuario y propietario) (_Req 3_)
- [x] 26. Permisos de cámara/galería en `app.json` con textos acordes (_Req 6_)
- [ ] 27. Sincronizar avatar entre dispositivos (refetch de perfil al arrancar) (_Req 3_)

## Modo claro (theming)

- [x] 28. Paquete `@stay/theme` (ThemeProvider, useTheme, useThemedStyles, store) (_Req 7_)
- [x] 29. Paletas duales + factories `createXStyles` en `@stay/styles` (_Req 7_)
- [x] 30. Toggle claro/oscuro/sistema persistente (_Req 7_)
- [x] 31. Theming aplicado: home, viajes, detalle de lugar, perfiles, auth/onboarding (_Req 7_)
- [x] 32. Theming re-aplicado a `explore` tras el merge (_Req 7_)
- [ ] 33. Theming en `(owner)/(tabs)/dashboard` (_Req 7_)
- [ ] 34. Theming en `(owner)/(tabs)/resenas` (_Req 7_)
- [ ] 35. Theming en `(owner)/propiedades/crear` (_Req 7_)
- [ ] 36. Theming en `(owner)/eventos/crear` (_Req 7_)
- [ ] 37. Theming en `(owner)/eventos/[id]` (_Req 7_)
- [ ] 38. Theming en `app/evento/[id]` (_Req 7_)
- [ ] 39. Theming en `app/agente` (_Req 7_)

## Pantallas y datos reales

- [x] 40. Home de usuario: saludo dinámico, buscador, categorías, eventos, alojamientos (_Req 8_)
- [x] 41. Dashboard de propietario con saludo dinámico y datos de API (_Req 8_)
- [x] 42. Pantalla "Planea un viaje" conectada al planificador IA (_Req 8_)
- [x] 43. `ImagenConRespaldo` para imágenes de lugares/eventos (_Req 8_)
- [x] 44. Perfil de usuario y perfil de propietario (5.ª tab) (_Req 3, 8_)

## Plataforma (Expo SDK 58)

- [x] 45. Merge de `develop` (SDK 58 + API real) conservando trabajo propio (_Req 9_)
- [x] 46. `package.json` (app + ui) y `pnpm-lock.yaml` alineados a SDK 58 (_Req 9_)
- [x] 47. `packages/ui`: forwardRef tipado + anotación explícita (TS2742) (_Req 9_)
- [x] 48. Layouts con `id={undefined}` (expo-router 58) (_Req 9_)
- [x] 49. `MapaRuta`: WebView re-tipado para React 19 (_Req 9_)
- [x] 50. `turbo check-types` 6/6 + bundle iOS generado sin errores (_Req 9_)
- [ ] 51. Deduplicar `react-native` en el árbol de pnpm (pins de metro) (_Req 9_)

## Catálogo de negocios

- [x] 52. Confirmar campo `propiedad.foto` existente (_Req 10_)
- [ ] 53. Poblar `foto` por categoría (imágenes representativas, cobertura 100%) (_Req 10_)
- [ ] 54. (Opcional) Fotos reales selectivas vía Google Places / GCP (_Req 10_)

## Recuperación de contraseña

- [x] 58. Flujo forgot-password → verify-code → reset-password (_Req 11_)

## Preferencias / intereses

- [x] 59. Pantalla de preferencias y selección de intereses (_Req 12_)
- [x] 60. Hooks de categorías/preferencias y guardado por usuario (_Req 12_)
- [x] 61. Orden de categorías por preferencias en Inicio/Explorar (_Req 12_)

## Planificador IA (agente)

- [x] 62. Capa cliente del agente (`utils/agente`) contra `POST /agente/itinerario` (_Req 13_)
- [x] 63. Ubicación del dispositivo on-demand (`useCurrentLocation`, expo-location) (_Req 13_)
- [x] 64. Pantalla del agente con itinerario y métricas (_Req 13_)
- [x] 65. Mapa de ruta con Leaflet en WebView (`MapaRuta`) (_Req 13_)
- [x] 66. Resumen del último itinerario en "Planea un viaje" (_Req 13_)

## Gestión de propietario (CRUD)

- [x] 67. Listado de propiedades del propietario (`useMisPropiedadesView`) (_Req 14_)
- [x] 68. Crear propiedad con validación (_Req 14_)
- [x] 69. Detalle de propiedad con reseñas y eventos próximos (_Req 14_)
- [x] 70. Listado de eventos del propietario (`useMisEventosView`) (_Req 15_)
- [x] 71. Crear/editar evento con `useEventoForm` y asociación de sedes (_Req 15_)
- [x] 72. Detalle de evento con eliminación confirmada (_Req 15_)
- [x] 73. Dashboard de propietario agregando métricas (`useOwnerDashboardView`) (_Req 15, 8_)

## Calificaciones y reseñas

- [x] 74. Crear/actualizar/eliminar calificación (`useCalificar`) (_Req 16_)
- [x] 75. Promedio y conteo reflejados en tarjetas y detalles (_Req 16_)

## Explorar / búsqueda

- [x] 76. Búsqueda normalizada con debounce, filtros y "Mostrar más" (`useBusqueda`) (_Req 17_)
- [x] 77. Anuncios de recuento para accesibilidad (_Req 17_)

## Verificación de propietario (onboarding)

- [x] 78. Subida de NIT/cédula a S3 por URL prefirmada (_Req 18_)
- [x] 79. Asignación de rol Propietario con las keys (`/auth/rol`) (_Req 18_)

## Premium y Soporte

- [x] 80. Pantalla Premium con planes y beneficios (_Req 19_)
- [x] 81. Pantalla Soporte con tickets, búsqueda y filtros (_Req 19_)

## Cierre / housekeeping

- [ ] 55. Commit de los cambios pendientes (copy de login, theming de `explore`) (_Req 7_)
- [ ] 56. Validación visual en simulador de modo claro en todas las pantallas (_Req 7_)
- [ ] 57. Borrar rama de respaldo `juanhoyos-backup-premerge` tras validar el merge (_Req 9_)
