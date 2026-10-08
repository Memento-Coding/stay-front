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
  },
  eventos: {
    all: ['eventos'] as const,
    lists: () => [...queryKeys.eventos.all, 'list'] as const,
    detail: (id: UUID) => [...queryKeys.eventos.all, 'detail', id] as const,
  },
  calificaciones: {
    all: ['calificaciones'] as const,
    lists: () => [...queryKeys.calificaciones.all, 'list'] as const,
    detail: (id: UUID) =>
      [...queryKeys.calificaciones.all, 'detail', id] as const,
  },
  eventoCalificacion: {
    all: ['evento-calificacion'] as const,
    byEvento: (idEvento: UUID) =>
      [...queryKeys.eventoCalificacion.all, idEvento] as const,
  },
} as const;
