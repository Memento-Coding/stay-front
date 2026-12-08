// Capa de servicio HTTP de las tablas puente (asociaciones).

import { apiFetch } from '@stay/query';
import type { UUID, DeleteResponse } from '../common.types';
import type {
  CreateEventoCalificacionRequest,
  CreatePropiedadCalificacionRequest,
  CreatePropiedadEventoRequest,
  AsociacionRegistro,
  CalificacionesDeEvento,
} from './asociaciones.types';

// --- Evento ↔ Calificación -------------------------------------------------

/**
 * POST /evento-calificacion — Crea una reseña ya asociada al evento
 * (calificación + asociación en una llamada; ver asociaciones.types.ts).
 */
export function createEventoCalificacion(
  body: CreateEventoCalificacionRequest,
): Promise<AsociacionRegistro> {
  return apiFetch<AsociacionRegistro>('/evento-calificacion', {
    method: 'POST',
    body,
  });
}

/**
 * GET /evento-calificacion/{id_evento}
 * Calificaciones asociadas a un evento.
 */
export function getCalificacionesDeEvento(
  idEvento: UUID,
  signal?: AbortSignal,
): Promise<CalificacionesDeEvento> {
  return apiFetch<CalificacionesDeEvento>(
    `/evento-calificacion/${idEvento}`,
    { method: 'GET', signal },
  );
}

/**
 * DELETE /evento-calificacion/{id_evento}
 * Elimina la asociación evento–calificación.
 */
export function deleteEventoCalificacion(
  idEvento: UUID,
): Promise<DeleteResponse> {
  return apiFetch<DeleteResponse>(`/evento-calificacion/${idEvento}`, {
    method: 'DELETE',
  });
}

// --- Propiedad ↔ Calificación ----------------------------------------------

/**
 * POST /propiedad-calificacion — Crea una reseña ya asociada a la propiedad
 * (calificación + asociación en una llamada; ver asociaciones.types.ts).
 */
export function createPropiedadCalificacion(
  body: CreatePropiedadCalificacionRequest,
): Promise<AsociacionRegistro> {
  return apiFetch<AsociacionRegistro>('/propiedad-calificacion', {
    method: 'POST',
    body,
  });
}

// --- Propiedad ↔ Evento ----------------------------------------------------

/** POST /propiedad-evento — Asocia un evento a una propiedad. */
export function createPropiedadEvento(
  body: CreatePropiedadEventoRequest,
): Promise<AsociacionRegistro> {
  return apiFetch<AsociacionRegistro>('/propiedad-evento', {
    method: 'POST',
    body,
  });
}
