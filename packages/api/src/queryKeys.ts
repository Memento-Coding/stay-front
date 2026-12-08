// Registro central de query keys de TanStack Query para los módulos
// de negocio. Mantener las keys aquí evita colisiones y facilita la
// invalidación de caché consistente entre servicios.

import type { UUID } from './common.types';

export const queryKeys = {
  usuarios: {
    all: ['usuarios'] as const,
    lists: () => [...queryKeys.usuarios.all, 'list'] as const,
    detail: (id: UUID) => [...queryKeys.usuarios.all, 'detail', id] as const,
  },
  roles: {
    all: ['roles'] as const,
    lists: () => [...queryKeys.roles.all, 'list'] as const,
    detail: (id: UUID) => [...queryKeys.roles.all, 'detail', id] as const,
  },
  propiedades: {
    all: ['propiedades'] as const,
    lists: () => [...queryKeys.propiedades.all, 'list'] as const,
    detail: (id: UUID) => [...queryKeys.propiedades.all, 'detail', id] as const,
    /** Búsqueda server-side por nombre (match parcial). */
    porNombre: (nombre: string) =>
      [...queryKeys.propiedades.all, 'nombre', nombre] as const,
  },
  eventos: {
    all: ['eventos'] as const,
    lists: () => [...queryKeys.eventos.all, 'list'] as const,
    detail: (id: UUID) => [...queryKeys.eventos.all, 'detail', id] as const,
    /** Eventos de un propietario concreto. */
    porPropietario: (idPropietario: UUID) =>
      [...queryKeys.eventos.all, 'propietario', idPropietario] as const,
  },
  /**
   * Calificaciones: solo detalle por ID. El backend no expone ningún
   * listado (`GET /calificacion` responde 400), así que no hay `lists()`.
   */
  calificaciones: {
    all: ['calificaciones'] as const,
    detail: (id: UUID) =>
      [...queryKeys.calificaciones.all, 'detail', id] as const,
  },
  propiedadCalificacion: {
    all: ['propiedad-calificacion'] as const,
    byPropiedad: (idPropiedad: UUID) =>
      [...queryKeys.propiedadCalificacion.all, idPropiedad] as const,
  },
  eventoCalificacion: {
    all: ['evento-calificacion'] as const,
    byEvento: (idEvento: UUID) =>
      [...queryKeys.eventoCalificacion.all, idEvento] as const,
  },
  /**
   * Módulo de categorías y preferencias de usuario.
   * Los endpoints viven en EXPO_PUBLIC_AGENT_URL, pero las keys
   * se registran aquí para evitar strings literales dispersos.
   */
  categorias: {
    all: ['categorias'] as const,
    /** Catálogo global de categorías (sin filtros). */
    catalogo: () => [...queryKeys.categorias.all, 'catalogo'] as const,
    /** Preferencias guardadas de un usuario concreto. */
    preferencias: (userId: string) =>
      [...queryKeys.categorias.all, 'preferencias', userId] as const,
  },
} as const;

