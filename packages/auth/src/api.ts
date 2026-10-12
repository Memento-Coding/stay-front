// Capa de acceso a la API de autenticación de Stay.
// Usa el cliente axios compartido de @stay/query.

import { Platform } from 'react-native';
// expo-file-system@57 solo expone uploadAsync / FileSystemUploadType en el
// subpath "legacy"; el entry principal migró a la nueva API File/UploadTask.
import * as FileSystem from 'expo-file-system/legacy';
import { apiFetch, ApiError } from '@stay/query';
import { decodeJwtPayload } from './google';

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
}

export type TipoDocumento = 'nit' | 'cedula';

/** Cuerpo de POST /auth/rol. Requiere al menos un identificador. */
export interface AsignarRolInput {
  rol: Rol;
  cognito_sub?: string;
  correo_electronico?: string;
  foto_nit?: string; // key de S3, solo propietario
  foto_cedula?: string; // key de S3, solo propietario
}

/**
 * Respuesta de POST /auth/rol. La forma depende del rol:
 * - Usuario: el backend NO devuelve foto_nit/foto_cedula (de ahí que sean
 *   opcionales, no `string | null`).
 * - Propietario: ambas claves presentes (valor o null explícito).
 * `ya_asignado` llega en la reasignación idempotente (HTTP 200).
 */
export interface AsignarRolResult {
  id_usuario: string;
  rol: Rol;
  foto_nit?: string | null;
  foto_cedula?: string | null;
  ya_asignado?: boolean;
}

/** Cuerpo de POST /auth/upload-url. `correo` se omite a propósito (ver design). */
export interface UploadUrlInput {
  tipo: TipoDocumento;
  contentType: string; // 'application/pdf' | 'image/jpeg' | 'image/png'
  cognito_sub?: string;
  filename?: string;
}

export interface UploadUrlResult {
  uploadUrl: string;
  key: string;
  contentType: string;
  expiresIn: number;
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

/** Asigna el rol tras el login. Público por ahora (auth:false). Idempotente. */
export function asignarRol(input: AsignarRolInput): Promise<AsignarRolResult> {
  return apiFetch<AsignarRolResult>('/auth/rol', {
    method: 'POST',
    auth: false,
    body: input,
  });
}

/** Pide una URL prefirmada de subida a S3. */
export function obtenerUploadUrl(input: UploadUrlInput): Promise<UploadUrlResult> {
  return apiFetch<UploadUrlResult>('/auth/upload-url', {
    method: 'POST',
    auth: false,
    body: input,
  });
}

/**
 * Sube el archivo a S3 con PUT. NO usa apiFetch/axios (baseURL distinto y sin
 * headers JSON ni Authorization). En nativo usa expo-file-system (bytes crudos,
 * Content-Type EXACTO acordado); en web usa fetch PUT con el File/Blob del picker.
 * `fileUri` es la URI local (`file://…`) devuelta por el picker.
 */
export async function subirArchivoS3(
  uploadUrl: string,
  fileUri: string,
  contentType: string,
  webFile?: Blob,
): Promise<void> {
  if (Platform.OS === 'web') {
    // En web expo-file-system.uploadAsync no existe; los Blob SÍ son fiables.
    const res = await fetch(uploadUrl, {
      method: 'PUT',
      headers: { 'Content-Type': contentType },
      body: webFile as BodyInit,
    });
    if (!res.ok) {
      throw new ApiError(
        res.status === 403
          ? 'La subida fue rechazada (Content-Type no coincide). Intenta de nuevo.'
          : `No se pudo subir el documento (HTTP ${res.status}).`,
        res.status,
      );
    }
    return;
  }

  // Nativo (iOS/Android): envía los bytes crudos del archivo. BINARY_CONTENT
  // deja `headers` como únicas cabeceras, así el Content-Type firmado coincide
  // byte a byte (evita 403 SignatureDoesNotMatch) y no manda un body vacío.
  const res = await FileSystem.uploadAsync(uploadUrl, fileUri, {
    httpMethod: 'PUT',
    uploadType: FileSystem.FileSystemUploadType.BINARY_CONTENT,
    headers: { 'Content-Type': contentType },
  });
  if (res.status < 200 || res.status >= 300) {
    throw new ApiError(
      res.status === 403
        ? 'La subida fue rechazada (Content-Type no coincide). Intenta de nuevo.'
        : `No se pudo subir el documento (HTTP ${res.status}).`,
      res.status,
    );
  }
}

/** Extrae el claim `sub` del idToken de Cognito, o undefined. */
export function getCognitoSub(tokens: AuthTokens | null): string | undefined {
  if (!tokens?.idToken) return undefined;
  const sub = decodeJwtPayload(tokens.idToken).sub;
  return typeof sub === 'string' ? sub : undefined;
}
