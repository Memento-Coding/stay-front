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
  suscrito?: boolean;
  foto_nit?: string;
  foto_cedula?: string;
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

/**
 * Autentica/registra mediante Google (vía Cognito).
 * Recibe el idToken de Cognito obtenido tras el intercambio local (PKCE).
 * `rol` solo es relevante en el alta de una cuenta nueva; en el inicio de
 * sesión de una cuenta existente el backend lo ignora y devuelve el rol real.
 */
export function googleAuth({
  idToken,
  rol,
}: {
  idToken: string;
  rol?: Rol;
}): Promise<LoginResult> {
  return apiFetch<LoginResult>('/auth/google', {
    method: 'POST',
    auth: false,
    body: { idToken, ...(rol ? { rol } : {}) },
  });
}
