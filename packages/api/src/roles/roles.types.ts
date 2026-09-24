// Contratos del módulo Roles (/roles).

import type { UUID, SoftDeletable } from '../common.types';

/** Entidad Rol tal como la devuelve el backend. */
export interface Rol extends SoftDeletable {
  id_rol: UUID;
  /** Máx. 50 caracteres, único. */
  nombre: string;
}

/** Body para crear un rol (POST /roles). */
export interface CreateRolRequest {
  /** Máx. 50 caracteres, único. */
  nombre: string;
}

/** Body para actualizar un rol (PUT /roles/{id}). */
export interface UpdateRolRequest {
  nombre: string;
}
