// @stay/api — Capa de conexión con el backend stay-serverless-app.
//
// Provee, por cada módulo de negocio:
//  - Tipado estricto (DTOs de Request/Response).
//  - Servicios HTTP (funciones apiFetch tipadas).
//  - Custom hooks de TanStack Query (loading/error/success/data + caché).
//
// La URL base se toma de EXPO_PUBLIC_API_URL (ver @stay/query/httpClient).

// --- Tipos y utilidades compartidas ---------------------------------------
export type {
  UUID,
  ISODateString,
  SoftDeletable,
  ConCalificacionAgregada,
  DeleteResponse,
} from './common.types';
export { parsePromedio } from './common.types';
export { queryKeys } from './queryKeys';

// --- Módulos de negocio -----------------------------------------------------
// Se re-exportan de forma plana (tipos + servicios + hooks).
export * from './usuarios';
export * from './roles';
export * from './propiedad';
export * from './evento';
export * from './calificacion';
export * from './asociaciones';

// --- Sistema ----------------------------------------------------------------
export { getHello } from './system/system.service';
export type { HelloResponse } from './system/system.service';

// --- Acceso por namespace (opcional) ---------------------------------------
// Útil cuando hay colisión de nombres entre módulos o con otros paquetes
// (p. ej. el tipo `Usuario` de @stay/api vs. el de @stay/auth):
//   import { Usuarios } from '@stay/api';
//   const u: Usuarios.Usuario = ...;
export * as Usuarios from './usuarios';
export * as Roles from './roles';
export * as Propiedades from './propiedad';
export * as Eventos from './evento';
export * as Calificaciones from './calificacion';
export * as Asociaciones from './asociaciones';
