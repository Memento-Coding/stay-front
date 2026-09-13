import axios, {
  AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';
import { useAuthStore } from '@stay/store';

// Extiende la config de axios con nuestra bandera `skipAuth` mediante
// module augmentation, para no colisionar con los tipos internos.
// (No usamos `auth` porque axios ya lo reserva para Basic Auth.)
declare module 'axios' {
  export interface AxiosRequestConfig {
    /** Si es true, no adjunta el token de autenticación. Default: false. */
    skipAuth?: boolean;
  }
}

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

/**
 * Instancia de axios compartida por toda la app.
 * - baseURL desde EXPO_PUBLIC_API_URL.
 * - JSON por defecto.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 20000,
});

// Request interceptor: inyecta el accessToken del authStore como Bearer,
// salvo que la petición marque auth:false.
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (!config.skipAuth) {
    const token = useAuthStore.getState().tokens?.accessToken;
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
  }
  return config;
});

// Response interceptor: normaliza cualquier error a ApiError.
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Sin baseURL configurada, axios falla al construir la URL.
    if (!API_URL) {
      return Promise.reject(new ApiError('EXPO_PUBLIC_API_URL no está configurada', 0));
    }

    // Respuesta del servidor con status de error.
    if (error.response) {
      const data = (error.response.data ?? {}) as Record<string, unknown>;
      const msg =
        (typeof data.error === 'string' && data.error) ||
        (typeof data.message === 'string' && data.message) ||
        'Ocurrió un error inesperado';
      return Promise.reject(new ApiError(msg, error.response.status));
    }

    // No hubo respuesta (red caída, timeout, DNS, etc.).
    return Promise.reject(
      new ApiError('No se pudo conectar con el servidor. Revisa tu conexión.', 0),
    );
  },
);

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
 * Helper genérico sobre la instancia de axios.
 * Mantiene una firma simple y devuelve directamente el cuerpo tipado.
 * Los errores ya llegan normalizados a ApiError por el interceptor.
 */
export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, headers, auth = true, signal } = options;

  const response = await apiClient.request<T>({
    url: path,
    method,
    data: body,
    headers,
    signal,
    skipAuth: !auth,
  });

  return response.data;
}
