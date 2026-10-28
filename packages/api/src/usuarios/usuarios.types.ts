// Contratos del módulo Usuarios (/usuarios).

import type { UUID, SoftDeletable } from '../common.types';

/**
 * Entidad Usuario tal como la devuelve el backend.
 *
 * Ojo con dos diferencias frente al contrato documentado:
 * - **No existe `id_rol`**: no viene ni en `GET /usuarios` ni en
 *   `GET /usuarios/{id}`, y `/roles` no está desplegado. El rol del usuario
 *   autenticado se lee de `Usuario.rol` de `@stay/auth`, no de aquí.
 * - `foto_perfil` solo viene en el detalle (`GET /usuarios/{id}`), no en la
 *   lista; y `contrasena` se expone en la lista (`null` o `"COGNITO"`).
 */
export interface Usuario extends SoftDeletable {
  id_usuario: UUID;
  nombre: string;
  correo_electronico: string;
  edad?: number | null;
  foto_perfil?: string | null;
  contrasena?: string | null;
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
}

/** Respuesta de PUT /usuarios/{id}: solo mensaje, no la entidad. */
export interface UsuarioMessageResponse {
  message: string;
}

/** Parámetro de ruta para operaciones sobre un usuario concreto. */
export interface UsuarioPathParams {
  id: UUID;
}
