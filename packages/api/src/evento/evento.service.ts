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
 * El backend hace borrado lógico, pero GET /evento todavía devuelve eventos
 * con `eliminado: true` (visto en producción con la suite E2E). Se filtran
 * aquí para que ninguna pantalla los muestre.
 */
function sinEliminados(eventos: Evento[]): Evento[] {
  return eventos.filter((e) => e.eliminado !== true);
}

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
  return sinEliminados(Array.isArray(res) ? res : res?.eventos ?? []);
}

/**
 * GET /eventos/propietario/{id} — Eventos de un propietario.
 *
 * OJO: la ruta usa el prefijo **plural** `/eventos`, distinto del `BASE`
 * (`/evento`) que usa el resto del módulo.
 *
 * Es la única forma de obtener los eventos de un propietario: la entidad
 * `Evento` no expone `id_propietario`, así que no se puede filtrar en cliente.
 */
export async function getEventosPorPropietario(
  idPropietario: UUID,
  signal?: AbortSignal,
): Promise<Evento[]> {
  const res = await apiFetch<EventoListResponse | Evento[]>(
    `/eventos/propietario/${idPropietario}`,
    { method: 'GET', signal },
  );
  return sinEliminados(Array.isArray(res) ? res : res?.eventos ?? []);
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
