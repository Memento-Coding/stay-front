import { useAuthStore } from '@stay/store';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

/** Error de API con el mensaje del backend y el status HTTP. */
export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface RequestOptions {
  method?: HttpMethod;
  body?: unknown;
  /** Cabeceras extra a mezclar con las por defecto. */
  headers?: Record<string, string>;
  /** Si es false, no adjunta el token de autenticación. Default: true. */
  auth?: boolean;
  /** AbortSignal para cancelar la petición (útil con TanStack Query). */
  signal?: AbortSignal;
}

/**
 * Cliente HTTP genérico basado en fetch.
 * - Antepone EXPO_PUBLIC_API_URL.
 * - Serializa/deserializa JSON.
 * - Inyecta el accessToken del authStore como Bearer (salvo auth:false).
 * - Normaliza errores a ApiError.
 */
export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, headers = {}, auth = true, signal } = options;

  if (!API_URL) {
    throw new ApiError('EXPO_PUBLIC_API_URL no está configurada', 0);
  }

  const finalHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...headers,
  };

  if (auth) {
    const token = useAuthStore.getState().tokens?.accessToken;
    if (token) {
      finalHeaders.Authorization = `Bearer ${token}`;
    }
  }

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch {
    throw new ApiError('No se pudo conectar con el servidor. Revisa tu conexión.', 0);
  }

  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    // respuesta sin cuerpo JSON
  }

  if (!res.ok) {
    const record = (data ?? {}) as Record<string, unknown>;
    const msg =
      (typeof record.error === 'string' && record.error) ||
      (typeof record.message === 'string' && record.message) ||
      'Ocurrió un error inesperado';
    throw new ApiError(msg, res.status);
  }

  return data as T;
}
