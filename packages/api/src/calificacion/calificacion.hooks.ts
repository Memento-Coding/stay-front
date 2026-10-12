// Custom hooks (TanStack Query) del módulo Calificaciones.

import { useQuery, useMutation, useQueryClient } from '@stay/query';
import { queryKeys } from '../queryKeys';
import type { UUID, DeleteResponse } from '../common.types';
import {
  getCalificaciones,
  getCalificacion,
  createCalificacion,
  updateCalificacion,
  deleteCalificacion,
} from './calificacion.service';
import type {
  Calificacion,
  CreateCalificacionRequest,
  UpdateCalificacionRequest,
} from './calificacion.types';

/** Lista de calificaciones. */
export function useCalificaciones() {
  return useQuery<Calificacion[], Error>({
    queryKey: queryKeys.calificaciones.lists(),
    queryFn: ({ signal }) => getCalificaciones(signal),
  });
}

/** Detalle de una calificación por ID. */
export function useCalificacion(id: UUID | undefined) {
  return useQuery<Calificacion, Error>({
    queryKey: queryKeys.calificaciones.detail(id ?? ''),
    queryFn: ({ signal }) => getCalificacion(id as UUID, signal),
    enabled: Boolean(id),
  });
}

/** Crea una calificación e invalida la lista. */
export function useCreateCalificacion() {
  const qc = useQueryClient();
  return useMutation<Calificacion, Error, CreateCalificacionRequest>({
    mutationKey: [...queryKeys.calificaciones.all, 'create'],
    mutationFn: (body) => createCalificacion(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.calificaciones.lists() });
    },
  });
}

interface UpdateCalificacionVariables {
  id: UUID;
  body: UpdateCalificacionRequest;
}

/** Actualiza una calificación e invalida lista + detalle. */
export function useUpdateCalificacion() {
  const qc = useQueryClient();
  return useMutation<Calificacion, Error, UpdateCalificacionVariables>({
    mutationKey: [...queryKeys.calificaciones.all, 'update'],
    mutationFn: ({ id, body }) => updateCalificacion(id, body),
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: queryKeys.calificaciones.lists() });
      qc.invalidateQueries({ queryKey: queryKeys.calificaciones.detail(id) });
    },
  });
}

/** Borrado lógico de una calificación e invalidación de la lista. */
export function useDeleteCalificacion() {
  const qc = useQueryClient();
  return useMutation<DeleteResponse, Error, UUID>({
    mutationKey: [...queryKeys.calificaciones.all, 'delete'],
    mutationFn: (id) => deleteCalificacion(id),
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: queryKeys.calificaciones.lists() });
      qc.removeQueries({ queryKey: queryKeys.calificaciones.detail(id) });
    },
  });
}
