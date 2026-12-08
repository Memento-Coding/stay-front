// Custom hooks (TanStack Query) de las tablas puente (asociaciones).

import { useQuery, useQueries, useMutation, useQueryClient } from '@stay/query';
import { queryKeys } from '../queryKeys';
import type { UUID, DeleteResponse } from '../common.types';
import {
  createEventoCalificacion,
  getCalificacionesDeEvento,
  deleteEventoCalificacion,
  createPropiedadCalificacion,
  getCalificacionesDePropiedad,
  createPropiedadEvento,
} from './asociaciones.service';
import type {
  CreateEventoCalificacionRequest,
  CreatePropiedadCalificacionRequest,
  CreatePropiedadEventoRequest,
  AsociacionRegistro,
  CalificacionesDeEvento,
  CalificacionesDePropiedad,
} from './asociaciones.types';

// --- Evento ↔ Calificación -------------------------------------------------

/** Calificaciones asociadas a un evento. */
export function useCalificacionesDeEvento(idEvento: UUID | undefined) {
  return useQuery<CalificacionesDeEvento, Error>({
    queryKey: queryKeys.eventoCalificacion.byEvento(idEvento ?? ''),
    queryFn: ({ signal }) =>
      getCalificacionesDeEvento(idEvento as UUID, signal),
    enabled: Boolean(idEvento),
  });
}

/** Asocia una calificación a un evento e invalida la relación. */
export function useCreateEventoCalificacion() {
  const qc = useQueryClient();
  return useMutation<
    AsociacionRegistro,
    Error,
    CreateEventoCalificacionRequest
  >({
    mutationKey: [...queryKeys.eventoCalificacion.all, 'create'],
    mutationFn: (body) => createEventoCalificacion(body),
    onSuccess: (_data, { id_evento }) => {
      qc.invalidateQueries({
        queryKey: queryKeys.eventoCalificacion.byEvento(id_evento),
      });
    },
  });
}

/** Elimina la asociación evento–calificación e invalida la relación. */
export function useDeleteEventoCalificacion() {
  const qc = useQueryClient();
  return useMutation<DeleteResponse, Error, UUID>({
    mutationKey: [...queryKeys.eventoCalificacion.all, 'delete'],
    mutationFn: (idEvento) => deleteEventoCalificacion(idEvento),
    onSuccess: (_data, idEvento) => {
      qc.invalidateQueries({
        queryKey: queryKeys.eventoCalificacion.byEvento(idEvento),
      });
    },
  });
}

// --- Propiedad ↔ Calificación ----------------------------------------------

/** Reseñas públicas de una propiedad. */
export function useCalificacionesDePropiedad(idPropiedad: UUID | undefined) {
  return useQuery<CalificacionesDePropiedad, Error>({
    queryKey: queryKeys.propiedadCalificacion.byPropiedad(idPropiedad ?? ''),
    queryFn: ({ signal }) =>
      getCalificacionesDePropiedad(idPropiedad as UUID, signal),
    enabled: Boolean(idPropiedad),
  });
}

/**
 * Reseñas de varias propiedades a la vez (vista del propietario). Comparte
 * caché con `useCalificacionesDePropiedad`.
 */
export function useCalificacionesDePropiedades(idsPropiedad: UUID[]) {
  return useQueries({
    queries: idsPropiedad.map((id) => ({
      queryKey: queryKeys.propiedadCalificacion.byPropiedad(id),
      queryFn: ({ signal }: { signal: AbortSignal }) => getCalificacionesDePropiedad(id, signal),
    })),
  });
}

/** Asocia una calificación a una propiedad. */
export function useCreatePropiedadCalificacion() {
  return useMutation<
    AsociacionRegistro,
    Error,
    CreatePropiedadCalificacionRequest
  >({
    mutationKey: ['propiedad-calificacion', 'create'],
    mutationFn: (body) => createPropiedadCalificacion(body),
  });
}

// --- Propiedad ↔ Evento ----------------------------------------------------

/** Asocia un evento a una propiedad. */
export function useCreatePropiedadEvento() {
  return useMutation<AsociacionRegistro, Error, CreatePropiedadEventoRequest>({
    mutationKey: ['propiedad-evento', 'create'],
    mutationFn: (body) => createPropiedadEvento(body),
  });
}
