import { useMutation } from '@stay/query';
import { useAuthStore } from '@stay/store';
import {
  login,
  register,
  asignarRol,
  obtenerUploadUrl,
  subirArchivoS3,
  getCognitoSub,
  ApiError,
} from './api';
import { loginWithGoogle, decodeJwtPayload, usuarioFromIdToken } from './google';
import type {
  LoginResult,
  RegisterInput,
  Rol,
  Usuario,
  AsignarRolResult,
  TipoDocumento,
} from './api';

interface LoginVariables {
  correo: string;
  contrasena: string;
}

/**
 * Inicia sesión y guarda la sesión (usuario + tokens) en el authStore.
 * Expone loading/error vía la propia mutación (mutation.isPending, mutation.error).
 */
export function useLoginMutation() {
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation<LoginResult, Error, LoginVariables>({
    mutationKey: ['auth', 'login'],
    mutationFn: ({ correo, contrasena }) => login(correo, contrasena),
    onSuccess: ({ usuario, tokens }) => {
      // El backend puede devolver usuario:null si el perfil RDS no existe aún.
      // En ese caso lo construimos desde los claims del idToken de Cognito.
      const usuarioFinal = usuario ?? usuarioFromIdToken(tokens.idToken);
      setSession(usuarioFinal, tokens);
    },
  });
}

/**
 * Inicia sesión con Google vía Cognito Hosted UI y guarda la sesión en el store.
 * No recibe variables: dispara el flujo OAuth en el navegador. El alta ya NO
 * envía rol (el rol se escoge después, en el onboarding post-login).
 */
export function useGoogleLoginMutation() {
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation<LoginResult, Error, void>({
    mutationKey: ['auth', 'google'],
    mutationFn: () => loginWithGoogle(),
    onSuccess: ({ usuario, tokens }) => {
      setSession(usuario, tokens);
    },
  });
}

interface RegisterVariables {
  nombre: string;
  correo: string;
  contrasena: string;
  edad?: number;
}

/**
 * Registra al usuario SIN iniciar sesión automáticamente.
 * Tras un alta exitosa, el usuario debe iniciar sesión manualmente
 * (flujo: registro -> login -> onboarding de tipo de cuenta).
 * El alta NO envía rol: el usuario resultante tiene rol:null.
 */
export function useRegisterMutation() {
  return useMutation<Usuario, Error, RegisterVariables>({
    mutationKey: ['auth', 'register'],
    mutationFn: ({ nombre, correo, contrasena, edad }) => {
      const input: RegisterInput = {
        nombre,
        correo_electronico: correo,
        contrasena,
        ...(edad !== undefined ? { edad } : {}),
      };
      // Solo crea la cuenta (Cognito + perfil en RDS). No auto-login.
      return register(input);
    },
  });
}

/**
 * Asigna el rol tras el login (onboarding). Refresca SOLO el perfil del store
 * con el rol real del backend (conserva los tokens). Idempotente en backend.
 */
export function useAsignarRolMutation() {
  const setUsuario = useAuthStore((s) => s.setUsuario);
  const usuario = useAuthStore((s) => s.usuario);
  const tokens = useAuthStore((s) => s.tokens);

  return useMutation<
    AsignarRolResult,
    Error,
    { rol: Rol; foto_nit?: string; foto_cedula?: string }
  >({
    mutationKey: ['auth', 'rol'],
    mutationFn: ({ rol, foto_nit, foto_cedula }) => {
      const sub = getCognitoSub(tokens);
      const correo = usuario?.correo_electronico;

      if (!correo && !sub) {
        throw new ApiError('No hay sesión activa para asignar el rol', 0);
      }

      // Detecta login Google: el idToken federado de Cognito incluye "identities".
      const payload = tokens?.idToken ? decodeJwtPayload(tokens.idToken) : {};
      const isGoogleLogin = Array.isArray(payload.identities);

      // Google → identificar por cognito_sub.
      // Login tradicional → identificar por correo_electronico.
      const identificador =
        isGoogleLogin && sub
          ? { cognito_sub: sub }
          : correo
            ? { correo_electronico: correo }
            : { cognito_sub: sub }; // fallback si no hay correo (no debería ocurrir)

      return asignarRol({
        rol,
        ...identificador,
        ...(foto_nit ? { foto_nit } : {}),
        ...(foto_cedula ? { foto_cedula } : {}),
      });
    },
    onSuccess: (data) => {
      if (usuario) setUsuario({ ...usuario, rol: data.rol });
    },
  });
}

/**
 * Sube un documento del propietario a S3 en 3 pasos:
 *   (a) pide la URL prefirmada, (b) hace el PUT con el Content-Type EXACTO,
 *   (c) devuelve la key para enviarla luego a /auth/rol.
 * El Content-Type se enhebra sin modificar entre (a) y (b).
 */
export function useUploadDocumentoMutation() {
  const tokens = useAuthStore((s) => s.tokens);

  return useMutation<
    { tipo: TipoDocumento; key: string },
    Error,
    {
      tipo: TipoDocumento;
      uri: string;
      contentType: string;
      filename?: string;
      webFile?: Blob;
    }
  >({
    mutationKey: ['auth', 'upload-doc'],
    mutationFn: async ({ tipo, uri, contentType, filename, webFile }) => {
      const sub = getCognitoSub(tokens);
      // (a) pedir URL prefirmada
      const { uploadUrl, key } = await obtenerUploadUrl({
        tipo,
        contentType,
        cognito_sub: sub,
        filename,
      });
      // (b) subir con el Content-Type EXACTO
      await subirArchivoS3(uploadUrl, uri, contentType, webFile);
      // (c) devolver la key para enviarla luego a /auth/rol
      return { tipo, key };
    },
  });
}
