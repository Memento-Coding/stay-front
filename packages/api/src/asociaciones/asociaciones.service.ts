// Capa de servicio HTTP de las tablas puente (asociaciones).

import { apiFetch } from '@stay/query';
import type { UUID, DeleteResponse } from '../common.types';
import type {
  CreateEventoCalificacionRequest,
  CreatePropiedadCalificacionRequest,
  CreatePropiedadEventoRequest,
  AsociacionRegistro,
  CalificacionesDeEvento,
  CalificacionesDePropiedad,
} from './asociaciones.types';
import type { Calificacion } from '../calificacion/calificacion.types';

/**
 * Los GET de reseñas responden `{ id_evento|id_propiedad, calificaciones }`.
 * Se acepta también un array suelto por compatibilidad.
 */
function soloCalificaciones(r: unknown): Calificacion[] {
  if (Array.isArray(r)) return r as Calificacion[];
  const lista = (r as { calificaciones?: unknown } | null)?.calificaciones;
  return Array.isArray(lista) ? (lista as Calificacion[]) : [];
}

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
  return apiFetch<unknown>(`/evento-calificacion/${idEvento}`, {
    method: 'GET',
    signal,
  }).then(soloCalificaciones);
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

/**
 * GET /propiedad-calificacion/{id_propiedad}
 * Reseñas públicas de una propiedad, con el nombre corto del autor.
 */
export function getCalificacionesDePropiedad(
  idPropiedad: UUID,
  signal?: AbortSignal,
): Promise<CalificacionesDePropiedad> {
  return apiFetch<unknown>(`/propiedad-calificacion/${idPropiedad}`, {
    method: 'GET',
    signal,
  }).then(soloCalificaciones);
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
