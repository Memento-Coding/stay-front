// Capa de servicio HTTP del módulo Roles.

import { apiFetch } from '@stay/query';
import type { UUID, DeleteResponse } from '../common.types';
import type { Rol, CreateRolRequest, UpdateRolRequest } from './roles.types';

const BASE = '/roles';

/** GET /roles — Lista todos los roles. */
export function getRoles(signal?: AbortSignal): Promise<Rol[]> {
  return apiFetch<Rol[]>(BASE, { method: 'GET', signal });
}

/** GET /roles/{id} — Rol por ID. */
export function getRol(id: UUID, signal?: AbortSignal): Promise<Rol> {
  return apiFetch<Rol>(`${BASE}/${id}`, { method: 'GET', signal });
}

/** POST /roles — Crea un rol. */
export function createRol(body: CreateRolRequest): Promise<Rol> {
  return apiFetch<Rol>(BASE, { method: 'POST', body });
}

/** PUT /roles/{id} — Actualiza un rol. */
export function updateRol(id: UUID, body: UpdateRolRequest): Promise<Rol> {
  return apiFetch<Rol>(`${BASE}/${id}`, { method: 'PUT', body });
}

/** DELETE /roles/{id} — Borrado lógico del rol. */
export function deleteRol(id: UUID): Promise<DeleteResponse> {
  return apiFetch<DeleteResponse>(`${BASE}/${id}`, { method: 'DELETE' });
}
