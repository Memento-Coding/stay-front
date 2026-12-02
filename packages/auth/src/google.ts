// Flujo de inicio de sesión con Google vía Cognito Hosted UI (OAuth 2.0 + PKCE).
// Cognito actúa como broker: maneja el OAuth con Google y devuelve los tokens
// del User Pool (idToken/accessToken/refreshToken), el mismo formato que el
// login con usuario/contraseña.

import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { googleAuth } from './api';
import type { AuthTokens, LoginResult, Rol, Usuario } from './api';

// Necesario en web/Expo para cerrar la pestaña del navegador al volver.
WebBrowser.maybeCompleteAuthSession();

const COGNITO_DOMAIN = process.env.EXPO_PUBLIC_COGNITO_DOMAIN ?? '';
const COGNITO_CLIENT_ID = process.env.EXPO_PUBLIC_COGNITO_CLIENT_ID ?? '';
// Scheme definido en app.json ("stay"). El redirect debe coincidir con las
// callback_urls configuradas en Cognito (ver infra-stay).
const REDIRECT_PATH = 'redirect';

/** Error de configuración / flujo de Google. */
export class GoogleAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'GoogleAuthError';
  }
}

/** Endpoints OAuth de la Hosted UI de Cognito. */
function getDiscovery(): AuthSession.DiscoveryDocument {
  return {
    authorizationEndpoint: `${COGNITO_DOMAIN}/oauth2/authorize`,
    tokenEndpoint: `${COGNITO_DOMAIN}/oauth2/token`,
    revocationEndpoint: `${COGNITO_DOMAIN}/oauth2/revoke`,
    endSessionEndpoint: `${COGNITO_DOMAIN}/logout`,
  };
}

/** Decodifica el payload de un JWT sin verificar firma (solo para leer claims). */
export function decodeJwtPayload(token: string): Record<string, unknown> {
  try {
    const payload = token.split('.')[1];
    if (!payload) return {};
    // base64url -> base64
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    );
    return JSON.parse(json);
  } catch {
    return {};
  }
}

/**
 * Foto de la cuenta de Google (claim `picture` del idToken de Cognito), o null.
 * Requiere que el User Pool mapee `picture` desde Google (ver infra-stay).
 * Google la entrega a 96px (sufijo `=s96-c`); se pide a 256px para que se vea
 * nítida en el perfil.
 */
export function fotoGoogleFromIdToken(idToken: string): string | null {
  const picture = decodeJwtPayload(idToken).picture;
  if (typeof picture !== 'string' || picture.trim() === '') return null;
  return picture.trim().replace(/=s\d+(-c)?$/, '=s256-c');
}

/** Construye un Usuario mínimo a partir de los claims del idToken de Cognito. */
export function usuarioFromIdToken(idToken: string): Usuario | null {
  const claims = decodeJwtPayload(idToken);
  const correo = typeof claims.email === 'string' ? claims.email : '';
  if (!correo) return null;

  return {
    id_usuario: typeof claims.sub === 'string' ? claims.sub : '',
    nombre: typeof claims.name === 'string' ? claims.name : correo,
    correo_electronico: correo,
    // El rol se resuelve con el perfil del backend; de momento null.
    rol: null,
    foto_perfil: fotoGoogleFromIdToken(idToken),
  };
}

/**
 * Ejecuta el flujo completo de Google Sign-In vía Cognito Hosted UI.
 * Devuelve un LoginResult compatible con el authStore, o lanza GoogleAuthError.
 *
 * `rol` solo se propaga al backend en el alta de una cuenta nueva (registro).
 * En el inicio de sesión no se envía, para no sobrescribir el rol existente.
 */
export async function loginWithGoogle(rol?: Rol): Promise<LoginResult> {
  if (!COGNITO_DOMAIN || !COGNITO_CLIENT_ID) {
    throw new GoogleAuthError(
      'Falta configurar EXPO_PUBLIC_COGNITO_DOMAIN o EXPO_PUBLIC_COGNITO_CLIENT_ID.',
    );
  }

  const discovery = getDiscovery();
  const redirectUri = AuthSession.makeRedirectUri({ scheme: 'stay', path: REDIRECT_PATH });

  // 1. Solicitud de autorización con PKCE, forzando el IdP de Google.
  const request = new AuthSession.AuthRequest({
    clientId: COGNITO_CLIENT_ID,
    redirectUri,
    responseType: AuthSession.ResponseType.Code,
    scopes: ['openid', 'email', 'profile'],
    usePKCE: true,
    extraParams: { identity_provider: 'Google' },
  });

  const result = await request.promptAsync(discovery);

  if (result.type === 'cancel' || result.type === 'dismiss') {
    throw new GoogleAuthError('Inicio de sesión cancelado.');
  }
  if (result.type !== 'success' || !result.params.code) {
    const err =
      (result.type === 'error' && result.error?.message) ||
      'No se pudo completar el inicio de sesión con Google.';
    throw new GoogleAuthError(err);
  }

  // 2. Intercambia el código de autorización por tokens de Cognito.
  const tokenResult = await AuthSession.exchangeCodeAsync(
    {
      clientId: COGNITO_CLIENT_ID,
      code: result.params.code,
      redirectUri,
      extraParams: request.codeVerifier
        ? { code_verifier: request.codeVerifier }
        : undefined,
    },
    discovery,
  );

  const idToken = tokenResult.idToken ?? '';
  const accessToken = tokenResult.accessToken ?? '';
  const refreshToken = tokenResult.refreshToken ?? '';

  if (!accessToken || !idToken) {
    throw new GoogleAuthError('Cognito no devolvió los tokens esperados.');
  }

  const tokens: AuthTokens = {
    idToken,
    accessToken,
    refreshToken,
    expiresIn: tokenResult.expiresIn,
    tokenType: tokenResult.tokenType ?? 'Bearer',
  };

  // 3. Resuelve el usuario (y su rol REAL de RDS) contra el backend.
  //    Usamos SIEMPRE los tokens de Cognito del intercambio local; del
  //    response tomamos únicamente el `usuario`. Si googleAuth lanza, el
  //    error se propaga (no enmascaramos con un usuario de rol:null).
  const { mensaje, usuario } = await googleAuth({ idToken, rol });

  // Si el perfil aún no tiene foto (cuenta creada antes de mapear `picture`
  // o backend sin actualizar), usamos la de la cuenta de Google.
  const fotoGoogle = fotoGoogleFromIdToken(idToken);
  const usuarioConFoto =
    usuario && !usuario.foto_perfil && fotoGoogle
      ? { ...usuario, foto_perfil: fotoGoogle }
      : usuario;

  return {
    mensaje: mensaje ?? 'Inicio de sesión con Google exitoso',
    tokens,
    usuario: usuarioConFoto,
  };
}
