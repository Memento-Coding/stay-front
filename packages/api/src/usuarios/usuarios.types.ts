// Contratos del módulo Usuarios (/usuarios).

import type { UUID, SoftDeletable } from '../common.types';

/** Entidad Usuario tal como la devuelve el backend. */
export interface Usuario extends SoftDeletable {
  id_usuario: UUID;
  nombre: string;
  correo_electronico: string;
  edad?: number | null;
  id_rol: UUID;
}

/** Body para crear un usuario (POST /usuarios). */
export interface CreateUsuarioRequest {
  nombre: string;
  correo_electronico: string;
  contrasena: string;
  /** Opcional. */
  edad?: number;
  id_rol: UUID;
}

/**
 * Body para actualizar un usuario (PUT /usuarios/{id}).
 * Actualización parcial: enviar al menos uno de los campos.
 */
export interface UpdateUsuarioRequest {
  nombre?: string;
  correo_electronico?: string;
  contrasena?: string;
  edad?: number;
  id_rol?: UUID;
}

/** Parámetro de ruta para operaciones sobre un usuario concreto. */
export interface UsuarioPathParams {
  id: UUID;
}
