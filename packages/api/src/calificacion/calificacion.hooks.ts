// Custom hooks (TanStack Query) del módulo Calificaciones.
//
// No hay hook de lista: `GET /calificacion` responde 400 y el backend no
// expone ningún listado ni filtro (ver calificacion.service.ts).

import { useQuery, useMutation, useQueryClient } from '@stay/query';
import { queryKeys } from '../queryKeys';
import type { UUID, DeleteResponse } from '../common.types';
import {
  getCalificacion,
  createCalificacion,
  updateCalificacion,
  deleteCalificacion,
} from './calificacion.service';
import type {
  Calificacion,
  CalificacionMessageResponse,
  CreateCalificacionRequest,
  UpdateCalificacionRequest,
} from './calificacion.types';

/** Detalle de una calificación por ID. Deshabilitado si no hay id. */
export function useCalificacion(id: UUID | undefined) {
  return useQuery<Calificacion, Error>({
    queryKey: queryKeys.calificaciones.detail(id ?? ''),
    queryFn: ({ signal }) => getCalificacion(id as UUID, signal),
    enabled: Boolean(id),
  });
}

/**
 * Crea una calificación.
 * Invalida el agregado de propiedades y eventos, porque el backend recalcula
 * `calificacion_promedio` / `total_calificaciones` en esas entidades.
 */
export function useCreateCalificacion() {
  const qc = useQueryClient();
  return useMutation<Calificacion, Error, CreateCalificacionRequest>({
    mutationKey: [...queryKeys.calificaciones.all, 'create'],
    mutationFn: (body) => createCalificacion(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.propiedades.all });
      qc.invalidateQueries({ queryKey: queryKeys.eventos.all });
    },
  });
}

interface UpdateCalificacionVariables {
  id: UUID;
  body: UpdateCalificacionRequest;
}

/** Actualiza una calificación e invalida su detalle y los agregados. */
export function useUpdateCalificacion() {
  const qc = useQueryClient();
  return useMutation<
    CalificacionMessageResponse,
    Error,
    UpdateCalificacionVariables
  >({
    mutationKey: [...queryKeys.calificaciones.all, 'update'],
    mutationFn: ({ id, body }) => updateCalificacion(id, body),
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: queryKeys.calificaciones.detail(id) });
      qc.invalidateQueries({ queryKey: queryKeys.propiedades.all });
      qc.invalidateQueries({ queryKey: queryKeys.eventos.all });
    },
  });
}

/** Borrado lógico de una calificación e invalidación de los agregados. */
export function useDeleteCalificacion() {
  const qc = useQueryClient();
  return useMutation<DeleteResponse, Error, UUID>({
    mutationKey: [...queryKeys.calificaciones.all, 'delete'],
    mutationFn: (id) => deleteCalificacion(id),
    onSuccess: (_data, id) => {
      qc.removeQueries({ queryKey: queryKeys.calificaciones.detail(id) });
      qc.invalidateQueries({ queryKey: queryKeys.propiedades.all });
      qc.invalidateQueries({ queryKey: queryKeys.eventos.all });
    },
  });
}
