// Capa de servicio HTTP del módulo Eventos.

import { apiFetch } from '@stay/query';
import type { UUID, DeleteResponse } from '../common.types';
import type {
  Evento,
  EventoListResponse,
  CreateEventoResponse,
  EventoMessageResponse,
  CreateEventoRequest,
  UpdateEventoRequest,
} from './evento.types';

const BASE = '/evento';

/**
 * GET /evento — Lista todos los eventos.
 * Tolera tanto un array directo como una respuesta envuelta
 * (`{ total, eventos }`), y siempre devuelve `Evento[]`.
 */
export async function getEventos(signal?: AbortSignal): Promise<Evento[]> {
  const res = await apiFetch<EventoListResponse | Evento[]>(BASE, {
    method: 'GET',
    signal,
  });
  if (Array.isArray(res)) return res;
  return res?.eventos ?? [];
}

/** GET /evento/{id} — Evento por ID. */
export function getEvento(id: UUID, signal?: AbortSignal): Promise<Evento> {
  return apiFetch<Evento>(`${BASE}/${id}`, { method: 'GET', signal });
}

/**
 * POST /evento — Crea un evento.
 * El backend responde `{ message, evento }`; devolvemos la entidad.
 */
export async function createEvento(
  body: CreateEventoRequest,
): Promise<Evento> {
  const res = await apiFetch<CreateEventoResponse>(BASE, {
    method: 'POST',
    body,
  });
  return res.evento;
}

/**
 * PUT /evento/{id} — Actualización parcial de un evento.
 * El backend responde solo `{ message }` (no la entidad actualizada).
 */
export function updateEvento(
  id: UUID,
  body: UpdateEventoRequest,
): Promise<EventoMessageResponse> {
  return apiFetch<EventoMessageResponse>(`${BASE}/${id}`, {
    method: 'PUT',
    body,
  });
}

/** DELETE /evento/{id} — Borrado lógico del evento. */
export function deleteEvento(id: UUID): Promise<DeleteResponse> {
  return apiFetch<DeleteResponse>(`${BASE}/${id}`, { method: 'DELETE' });
}
