// Capa de servicio HTTP del módulo Calificaciones.

import { apiFetch } from '@stay/query';
import type { UUID, DeleteResponse } from '../common.types';
import type {
  Calificacion,
  CreateCalificacionRequest,
  UpdateCalificacionRequest,
} from './calificacion.types';

const BASE = '/calificacion';

/** GET /calificacion — Sin ID lista todas las calificaciones. */
export function getCalificaciones(
  signal?: AbortSignal,
): Promise<Calificacion[]> {
  return apiFetch<Calificacion[]>(BASE, { method: 'GET', signal });
}

/** GET /calificacion/{id_calificacion} — Calificación por ID. */
export function getCalificacion(
  idCalificacion: UUID,
  signal?: AbortSignal,
): Promise<Calificacion> {
  return apiFetch<Calificacion>(`${BASE}/${idCalificacion}`, {
    method: 'GET',
    signal,
  });
}

/** POST /calificacion — Crea una calificación. */
export function createCalificacion(
  body: CreateCalificacionRequest,
): Promise<Calificacion> {
  return apiFetch<Calificacion>(BASE, { method: 'POST', body });
}

/** PUT /calificacion/{id_calificacion} — Actualización parcial. */
export function updateCalificacion(
  idCalificacion: UUID,
  body: UpdateCalificacionRequest,
): Promise<Calificacion> {
  return apiFetch<Calificacion>(`${BASE}/${idCalificacion}`, {
    method: 'PUT',
    body,
  });
}

/** DELETE /calificacion/{id_calificacion} — Borrado lógico. */
export function deleteCalificacion(
  idCalificacion: UUID,
): Promise<DeleteResponse> {
  return apiFetch<DeleteResponse>(`${BASE}/${idCalificacion}`, {
    method: 'DELETE',
  });
}
