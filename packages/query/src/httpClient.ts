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
    /** Marca interna: la petición ya se reintentó tras renovar el token. */
    _reintento?: boolean;
  }
}

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';
const COGNITO_CLIENT_ID = process.env.EXPO_PUBLIC_COGNITO_CLIENT_ID ?? '';
const COGNITO_REGION = process.env.EXPO_PUBLIC_COGNITO_REGION ?? 'us-east-2';

/** Segundos de margen: el token se renueva si vence antes de este plazo. */
const MARGEN_RENOVACION = 60;

/** Fecha de vencimiento (exp, en segundos) de un JWT, o null si no se puede leer. */
function vencimientoJwt(token: string): number | null {
  try {
    const payload = token.split('.')[1];
    if (!payload) return null;
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = JSON.parse(atob(base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=')));
    return typeof json.exp === 'number' ? json.exp : null;
  } catch {
    return null;
  }
}

let renovacionEnCurso: Promise<string | null> | null = null;

/**
 * Pide a Cognito un accessToken nuevo con el refreshToken guardado
 * (flujo REFRESH_TOKEN_AUTH) y lo guarda en el authStore. Las peticiones que
 * llegan mientras tanto esperan la misma renovación. Devuelve null si no se pudo.
 */
export function renovarToken(): Promise<string | null> {
  if (renovacionEnCurso) return renovacionEnCurso;
  const refreshToken = useAuthStore.getState().tokens?.refreshToken;
  if (!refreshToken || !COGNITO_CLIENT_ID) return Promise.resolve(null);

  renovacionEnCurso = (async () => {
    try {
      const res = await fetch(`https://cognito-idp.${COGNITO_REGION}.amazonaws.com/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-amz-json-1.1',
          'X-Amz-Target': 'AWSCognitoIdentityProviderService.InitiateAuth',
        },
        body: JSON.stringify({
          AuthFlow: 'REFRESH_TOKEN_AUTH',
          ClientId: COGNITO_CLIENT_ID,
          AuthParameters: { REFRESH_TOKEN: refreshToken },
        }),
      });
      if (!res.ok) return null;
      const data = (await res.json()) as {
        AuthenticationResult?: { AccessToken?: string; IdToken?: string };
      };
      const nuevo = data.AuthenticationResult;
      const actuales = useAuthStore.getState().tokens;
      if (!nuevo?.AccessToken || !actuales) return null;
      useAuthStore.setState({
        tokens: {
          ...actuales,
          accessToken: nuevo.AccessToken,
          idToken: nuevo.IdToken ?? actuales.idToken,
        },
        userToken: nuevo.AccessToken,
      });
      return nuevo.AccessToken;
    } catch {
      return null;
    } finally {
      renovacionEnCurso = null;
    }
  })();
  return renovacionEnCurso;
}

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
// salvo que la petición marque auth:false. Si el token está por vencer (dura
// una hora), primero lo renueva con el refreshToken.
apiClient.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  if (!config.skipAuth) {
    let token = useAuthStore.getState().tokens?.accessToken;
    const exp = token ? vencimientoJwt(token) : null;
    if (token && exp !== null && exp - Date.now() / 1000 < MARGEN_RENOVACION) {
      token = (await renovarToken()) ?? token;
    }
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
  }
  return config;
});

// Response interceptor: normaliza cualquier error a ApiError.
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    // 401 con sesión: se renueva el token una sola vez y se repite la petición.
    const original = error.config;
    if (error.response?.status === 401 && original && !original.skipAuth && !original._reintento) {
      const token = await renovarToken();
      if (token) {
        original._reintento = true;
        original.headers.set('Authorization', `Bearer ${token}`);
        return apiClient.request(original);
      }
    }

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
