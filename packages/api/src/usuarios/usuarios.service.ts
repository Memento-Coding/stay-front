// Capa de servicio HTTP del módulo Usuarios.
// Usa el helper compartido apiFetch de @stay/query (axios + interceptores).

import { apiFetch } from '@stay/query';
import type { UUID, DeleteResponse } from '../common.types';
import type {
  Usuario,
  CreateUsuarioRequest,
  UpdateUsuarioRequest,
} from './usuarios.types';

const BASE = '/usuarios';

/** GET /usuarios — Lista todos los usuarios no eliminados. */
export function getUsuarios(signal?: AbortSignal): Promise<Usuario[]> {
  return apiFetch<Usuario[]>(BASE, { method: 'GET', signal });
}

/** GET /usuarios/{id} — Usuario por ID. */
export function getUsuario(id: UUID, signal?: AbortSignal): Promise<Usuario> {
  return apiFetch<Usuario>(`${BASE}/${id}`, { method: 'GET', signal });
}

/** POST /usuarios — Crea un usuario. */
export function createUsuario(body: CreateUsuarioRequest): Promise<Usuario> {
  return apiFetch<Usuario>(BASE, { method: 'POST', body });
}

/** PUT /usuarios/{id} — Actualización parcial de un usuario. */
export function updateUsuario(
  id: UUID,
  body: UpdateUsuarioRequest,
): Promise<Usuario> {
  return apiFetch<Usuario>(`${BASE}/${id}`, { method: 'PUT', body });
}

/** DELETE /usuarios/{id} — Borrado lógico del usuario. */
export function deleteUsuario(id: UUID): Promise<DeleteResponse> {
  return apiFetch<DeleteResponse>(`${BASE}/${id}`, { method: 'DELETE' });
}
