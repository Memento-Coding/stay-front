// Capa de acceso a la API de autenticación de Stay.
// Usa el cliente axios compartido de @stay/query.

import { Platform } from 'react-native';
// expo-file-system@57 solo expone uploadAsync / FileSystemUploadType en el
// subpath "legacy"; el entry principal migró a la nueva API File/UploadTask.
import * as FileSystem from 'expo-file-system/legacy';
import { apiFetch, ApiError } from '@stay/query';
import { decodeJwtPayload } from './google';
import { t } from '@stay/i18n';

// Re-exportamos ApiError para que los consumidores de @stay/auth
// puedan seguir importándolo desde aquí.
export { ApiError };

export type Rol = 'Usuario' | 'Propietario';

export interface Usuario {
  id_usuario: string;
  nombre: string;
  correo_electronico: string;
  rol: Rol | null;
  /** URL de la foto de perfil, o null si no tiene. */
  foto_perfil?: string | null;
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

/** Tipos de archivo que acepta POST /auth/upload-url. */
export type TipoUpload = TipoDocumento | 'avatar';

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
  tipo: TipoUpload;
  contentType: string; // 'application/pdf' | 'image/jpeg' | 'image/png'
  cognito_sub?: string;
  filename?: string;
}

/** Cuerpo de PUT /usuarios/{id}. Todos los campos son opcionales. */
export interface ActualizarUsuarioInput {
  nombre?: string;
  correo_electronico?: string;
  edad?: number | null;
  /** Key de S3 o URL para establecer la foto, o null para eliminarla. */
  foto_perfil?: string | null;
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

/** Asigna el rol tras el login. Exige el accessToken del propio usuario. Idempotente. */
export function asignarRol(input: AsignarRolInput): Promise<AsignarRolResult> {
  return apiFetch<AsignarRolResult>('/auth/rol', {
    method: 'POST',
    body: input,
  });
}

/** Pide una URL prefirmada de subida a S3. Exige el accessToken del propio usuario. */
export function obtenerUploadUrl(input: UploadUrlInput): Promise<UploadUrlResult> {
  return apiFetch<UploadUrlResult>('/auth/upload-url', {
    method: 'POST',
    body: input,
  });
}

/**
 * Actualiza los datos del usuario (PUT /usuarios/{id}). Se usa, entre otros,
 * para gestionar la foto de perfil: pasar `foto_perfil` con la key de S3 para
 * establecerla, o `null` para eliminarla. El backend devuelve el usuario con
 * `foto_perfil` ya resuelta a una URL lista para pintar (firmada o directa).
 */
export function actualizarUsuario(
  id: string,
  input: ActualizarUsuarioInput,
): Promise<Usuario> {
  return apiFetch<Usuario>(`/usuarios/${id}`, {
    method: 'PUT',
    body: input,
  });
}

/** Registro de propietario (GET/PUT /propietarios/{id}): keys S3 de sus documentos. */
export interface Propietario {
  id_usuario: string;
  foto_nit: string | null;
  foto_cedula: string | null;
}

/** Datos del propietario, entre ellos si ya subió el NIT y la cédula. */
export function obtenerPropietario(idUsuario: string): Promise<Propietario> {
  return apiFetch<Propietario>(`/propietarios/${idUsuario}`);
}

/** Guarda la key S3 del NIT o de la cédula ya subidos. */
export function actualizarDocumentosPropietario(
  idUsuario: string,
  input: { foto_nit?: string | null; foto_cedula?: string | null },
): Promise<Propietario> {
  return apiFetch<Propietario>(`/propietarios/${idUsuario}`, {
    method: 'PUT',
    body: input,
  });
}

/**
 * Sube una imagen de avatar a S3 y devuelve la *key* del objeto (no la URL).
 * Flujo: pide una upload-url tipo 'avatar', sube el binario con PUT y retorna
 * la key, que luego se guarda vía `actualizarUsuario({ foto_perfil: key })`.
 *
 * @param fileUri URI local de la imagen (file://…) devuelta por el picker.
 * @param contentType 'image/jpeg' | 'image/png'.
 * @param cognitoSub sub de Cognito, para organizar la ruta en el bucket.
 * @param webFile Blob del picker en web (en nativo se ignora).
 */
export async function subirAvatar(
  fileUri: string,
  contentType: string,
  cognitoSub?: string,
  webFile?: Blob,
): Promise<string> {
  const { uploadUrl, key } = await obtenerUploadUrl({
    tipo: 'avatar',
    contentType,
    cognito_sub: cognitoSub,
  });
  await subirArchivoS3(uploadUrl, fileUri, contentType, webFile);
  return key;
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
      body: webFile as Blob,
    });
    if (!res.ok) {
      throw new ApiError(
        res.status === 403
          ? t('docs.rechazada')
          : t('docs.errSubir', { status: res.status }),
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
    // En primer plano: el usuario espera la subida en pantalla. La sesión en
    // segundo plano (valor por defecto) falla en el simulador de iOS.
    sessionType: FileSystem.FileSystemSessionType.FOREGROUND,
    uploadType: FileSystem.FileSystemUploadType.BINARY_CONTENT,
    headers: { 'Content-Type': contentType },
  });
  if (res.status < 200 || res.status >= 300) {
    throw new ApiError(
      res.status === 403
        ? t('docs.rechazada')
        : t('docs.errSubir', { status: res.status }),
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
