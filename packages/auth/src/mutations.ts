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
import { loginWithGoogle } from './google';
import type {
  LoginResult,
  RegisterInput,
  Rol,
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
      setSession(usuario, tokens);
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
 * Registra al usuario y, acto seguido, inicia sesión para obtener los tokens.
 * El alta ya NO envía rol: el usuario resultante tiene rol:null y el onboarding
 * post-login se encarga de la selección. Guarda la sesión en el authStore.
 */
export function useRegisterMutation() {
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation<LoginResult, Error, RegisterVariables>({
    mutationKey: ['auth', 'register'],
    mutationFn: async ({ nombre, correo, contrasena, edad }) => {
      const input: RegisterInput = {
        nombre,
        correo_electronico: correo,
        contrasena,
        ...(edad !== undefined ? { edad } : {}),
      };
      // 1. Crear la cuenta (Cognito + perfil en RDS).
      await register(input);
      // 2. Iniciar sesión automáticamente para obtener los tokens JWT.
      return login(correo, contrasena);
    },
    onSuccess: ({ usuario, tokens }) => {
      setSession(usuario, tokens);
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
      if (!sub && !correo) {
        throw new ApiError('No hay sesión activa para asignar el rol', 0);
      }
      return asignarRol({
        rol,
        ...(sub ? { cognito_sub: sub } : { correo_electronico: correo }),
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
