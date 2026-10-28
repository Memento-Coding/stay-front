// Capa de servicio HTTP del módulo Calificaciones.
//
// Limitación del backend: NO existe forma de listar calificaciones.
// `GET /calificacion` responde 400 y no acepta ningún filtro
// (`id_propiedad`, `id_evento`, `id_cliente` → 400). La única lectura
// posible es por ID conocido, vía query string.
//
// Para mostrar el rating de una propiedad o un evento se usan los campos
// agregados que el backend ya embute en esas entidades
// (`calificacion_promedio` / `total_calificaciones`), y para las reseñas de
// un evento, `GET /evento-calificacion/{id_evento}` del módulo asociaciones.

import { apiFetch } from '@stay/query';
import type { UUID, DeleteResponse } from '../common.types';
import type {
  Calificacion,
  CreateCalificacionResponse,
  CalificacionMessageResponse,
  CreateCalificacionRequest,
  UpdateCalificacionRequest,
} from './calificacion.types';

const BASE = '/calificacion';

/**
 * GET /calificacion?id_calificacion={id} — Calificación por ID.
 * El ID viaja en query string: la ruta `/calificacion/{id}` no existe (403).
 */
export function getCalificacion(
  idCalificacion: UUID,
  signal?: AbortSignal,
): Promise<Calificacion> {
  return apiFetch<Calificacion>(
    `${BASE}?id_calificacion=${encodeURIComponent(idCalificacion)}`,
    { method: 'GET', signal },
  );
}

/**
 * POST /calificacion — Crea una calificación.
 * El backend responde `{ message, calificacion }`; devolvemos la entidad.
 */
export async function createCalificacion(
  body: CreateCalificacionRequest,
): Promise<Calificacion> {
  const res = await apiFetch<CreateCalificacionResponse>(BASE, {
    method: 'POST',
    body,
  });
  return res.calificacion;
}

/**
 * PUT /calificacion/{id_calificacion} — Actualización parcial.
 * El backend responde solo `{ message }` (no la entidad actualizada).
 */
export function updateCalificacion(
  idCalificacion: UUID,
  body: UpdateCalificacionRequest,
): Promise<CalificacionMessageResponse> {
  return apiFetch<CalificacionMessageResponse>(`${BASE}/${idCalificacion}`, {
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
