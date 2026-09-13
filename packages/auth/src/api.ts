// Capa de acceso a la API de autenticación de Stay.
// Usa el cliente axios compartido de @stay/query.

import { apiFetch, ApiError } from '@stay/query';

// Re-exportamos ApiError para que los consumidores de @stay/auth
// puedan seguir importándolo desde aquí.
export { ApiError };

export type Rol = 'Usuario' | 'Propietario';

export interface Usuario {
  id_usuario: string;
  nombre: string;
  correo_electronico: string;
  rol: Rol | null;
}

export interface AuthTokens {
  idToken: string;
  accessToken: string;
  refreshToken: string;
  expiresIn?: number;
  tokenType?: string;
}

export interface LoginResult {
  mensaje: string;
  tokens: AuthTokens;
  usuario: Usuario | null;
}

export interface RegisterInput {
  nombre: string;
  correo_electronico: string;
  contrasena: string;
  edad?: number;
  rol?: Rol;
}

/** Inicia sesión con correo y contraseña. */
export function login(
  correo_electronico: string,
  contrasena: string,
): Promise<LoginResult> {
  return apiFetch<LoginResult>('/auth/login', {
    method: 'POST',
    // Login es público: no adjuntamos token.
    auth: false,
    body: {
      correo_electronico: correo_electronico.trim().toLowerCase(),
      contrasena,
    },
  });
}

/** Registra un nuevo usuario. */
export function register(input: RegisterInput): Promise<Usuario> {
  return apiFetch<Usuario>('/auth/register', {
    method: 'POST',
    auth: false,
    body: input,
  });
}
