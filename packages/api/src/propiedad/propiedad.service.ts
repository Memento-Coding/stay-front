// Capa de servicio HTTP del módulo Propiedades.
// El backend expone lista + create/update/delete (sin GET por ID).

import { apiFetch } from '@stay/query';
import type { UUID, DeleteResponse } from '../common.types';
import type {
  Propiedad,
  PropiedadListResponse,
  CreatePropiedadResponse,
  PropiedadMessageResponse,
  CreatePropiedadRequest,
  UpdatePropiedadRequest,
} from './propiedad.types';

const BASE = '/propiedad';

/**
 * GET /propiedad — Lista las propiedades no eliminadas.
 * El backend responde `{ total, propiedades }`, pero toleramos también un
 * array directo por si el contrato cambia; siempre devolvemos `Propiedad[]`.
 */
export async function getPropiedades(
  signal?: AbortSignal,
): Promise<Propiedad[]> {
  const res = await apiFetch<PropiedadListResponse | Propiedad[]>(BASE, {
    method: 'GET',
    signal,
  });
  if (Array.isArray(res)) return res;
  return res?.propiedades ?? [];
}

/**
 * POST /propiedad — Crea una propiedad.
 * El backend responde `{ message, propiedad }`; devolvemos la entidad.
 */
export async function createPropiedad(
  body: CreatePropiedadRequest,
): Promise<Propiedad> {
  const res = await apiFetch<CreatePropiedadResponse>(BASE, {
    method: 'POST',
    body,
  });
  return res.propiedad;
}

/**
 * PUT /propiedad/{id_propiedad} — Actualización parcial de una propiedad.
 * El backend responde solo `{ message }` (no la entidad actualizada).
 */
export function updatePropiedad(
  idPropiedad: UUID,
  body: UpdatePropiedadRequest,
): Promise<PropiedadMessageResponse> {
  return apiFetch<PropiedadMessageResponse>(`${BASE}/${idPropiedad}`, {
    method: 'PUT',
    body,
  });
}

/** DELETE /propiedad/{id_propiedad} — Borrado lógico de la propiedad. */
export function deletePropiedad(idPropiedad: UUID): Promise<DeleteResponse> {
  return apiFetch<DeleteResponse>(`${BASE}/${idPropiedad}`, {
    method: 'DELETE',
  });
}
