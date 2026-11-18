// Recuperación de contraseña contra Cognito.
//
// El backend de Stay no expone endpoints para esto, pero el app client de
// Cognito no tiene secret (infra-stay/modules/cognito: generate_secret = false),
// así que ForgotPassword y ConfirmForgotPassword se pueden llamar directo desde
// la app, sin credenciales de AWS: solo con el ClientId público.

const COGNITO_DOMAIN = process.env.EXPO_PUBLIC_COGNITO_DOMAIN ?? '';
const COGNITO_CLIENT_ID = process.env.EXPO_PUBLIC_COGNITO_CLIENT_ID ?? '';

/** Región del user pool: explícita o deducida del dominio de la Hosted UI. */
function cognitoRegion(): string {
  const explicita = process.env.EXPO_PUBLIC_COGNITO_REGION;
  if (explicita) return explicita;
  const match = COGNITO_DOMAIN.match(/\.auth\.([a-z0-9-]+)\.amazoncognito\.com/);
  return match?.[1] ?? 'us-east-2';
}

export class PasswordResetError extends Error {
  constructor(
    message: string,
    public readonly code?: string,
  ) {
    super(message);
    this.name = 'PasswordResetError';
  }
}

/** Traduce los códigos de error de Cognito a mensajes para el usuario. */
function mensajeDeError(code: string | undefined): string {
  switch (code) {
    case 'CodeMismatchException':
      return 'El código no es válido. Revísalo e inténtalo de nuevo.';
    case 'ExpiredCodeException':
      return 'El código expiró. Solicita uno nuevo.';
    case 'InvalidPasswordException':
      return 'La contraseña no cumple los requisitos de seguridad.';
    case 'LimitExceededException':
    case 'TooManyRequestsException':
    case 'TooManyFailedAttemptsException':
      return 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.';
    case 'InvalidParameterException':
      return 'Esta cuenta no puede recuperar la contraseña. Si entraste con Google, inicia sesión con Google.';
    default:
      return 'No pudimos completar la solicitud. Inténtalo de nuevo.';
  }
}

async function cognito<T>(accion: string, body: Record<string, unknown>): Promise<T> {
  if (!COGNITO_CLIENT_ID) {
    throw new PasswordResetError('Falta configurar EXPO_PUBLIC_COGNITO_CLIENT_ID.');
  }
  let res: Response;
  try {
    res = await fetch(`https://cognito-idp.${cognitoRegion()}.amazonaws.com/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-amz-json-1.1',
        'X-Amz-Target': `AWSCognitoIdentityProviderService.${accion}`,
      },
      body: JSON.stringify({ ClientId: COGNITO_CLIENT_ID, ...body }),
    });
  } catch {
    throw new PasswordResetError('Revisa tu conexión e inténtalo de nuevo.');
  }
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    // Cognito devuelve el tipo como "__type": "CodeMismatchException" (a veces con prefijo).
    const tipo = String(data.__type ?? '').split('#').pop();
    throw new PasswordResetError(mensajeDeError(tipo), tipo);
  }
  return data as T;
}

const normalizarCorreo = (correo: string) => correo.trim().toLowerCase();

/**
 * Envía el código de recuperación al correo.
 *
 * Si el correo no existe, Cognito (con prevent_user_existence_errors) responde
 * igual que si existiera, así que la UI no revela qué correos están registrados.
 */
export async function solicitarCodigoRecuperacion(correo: string): Promise<void> {
  try {
    await cognito('ForgotPassword', { Username: normalizarCorreo(correo) });
  } catch (err) {
    // Sin prevent_user_existence_errors, un correo inexistente da UserNotFound:
    // se trata como éxito para no filtrar qué correos existen.
    if (err instanceof PasswordResetError && err.code === 'UserNotFoundException') return;
    throw err;
  }
}

/** Fija la nueva contraseña con el código recibido por correo. */
export async function confirmarNuevaContrasena(
  correo: string,
  codigo: string,
  nuevaContrasena: string,
): Promise<void> {
  await cognito('ConfirmForgotPassword', {
    Username: normalizarCorreo(correo),
    ConfirmationCode: codigo.trim(),
    Password: nuevaContrasena,
  });
}
