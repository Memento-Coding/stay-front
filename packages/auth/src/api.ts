// Capa de acceso a la API de autenticación de Stay.
// Usa fetch nativo (sin dependencias extra).

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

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

/** Error de API con el mensaje que devuelve el backend y el status HTTP. */
export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(path: string, body: unknown): Promise<T> {
  if (!API_URL) {
    throw new ApiError('EXPO_PUBLIC_API_URL no está configurada', 0);
  }

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError('No se pudo conectar con el servidor. Revisa tu conexión.', 0);
  }

  let data: any = null;
  try {
    data = await res.json();
  } catch {
    // respuesta sin cuerpo JSON
  }

  if (!res.ok) {
    const msg = data?.error || data?.message || 'Ocurrió un error inesperado';
    throw new ApiError(msg, res.status);
  }

  return data as T;
}

/** Inicia sesión con correo y contraseña. */
export function login(
  correo_electronico: string,
  contrasena: string
): Promise<LoginResult> {
  return request<LoginResult>('/auth/login', {
    correo_electronico: correo_electronico.trim().toLowerCase(),
    contrasena,
  });
}

/** Registra un nuevo usuario. */
export function register(input: RegisterInput): Promise<Usuario> {
  return request<Usuario>('/auth/register', input);
}
