import { useMutation } from '@stay/query';
import { useAuthStore } from '@stay/store';
import { login, register } from './api';
import { loginWithGoogle } from './google';
import type { LoginResult, RegisterInput, Rol } from './api';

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
 * No recibe variables: dispara el flujo OAuth en el navegador.
 */
export function useGoogleLoginMutation() {
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation<LoginResult, Error, { rol?: Rol } | void>({
    mutationKey: ['auth', 'google'],
    mutationFn: (vars) => loginWithGoogle(vars ? vars.rol : undefined),
    onSuccess: ({ usuario, tokens }) => {
      setSession(usuario, tokens);
    },
  });
}

interface RegisterVariables {
  nombre: string;
  correo: string;
  contrasena: string;
  rol: Rol;
  suscrito?: boolean;
  foto_nit?: string;
  foto_cedula?: string;
}

/**
 * Registra al usuario y, acto seguido, inicia sesión para obtener los tokens.
 * Guarda la sesión resultante en el authStore.
 */
export function useRegisterMutation() {
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation<LoginResult, Error, RegisterVariables>({
    mutationKey: ['auth', 'register'],
    mutationFn: async ({
      nombre,
      correo,
      contrasena,
      rol,
      suscrito,
      foto_nit,
      foto_cedula,
    }) => {
      const input: RegisterInput = {
        nombre,
        correo_electronico: correo,
        contrasena,
        rol,
        // Campos extra condicionales según el rol (solo si vienen definidos).
        ...(suscrito !== undefined ? { suscrito } : {}),
        ...(foto_nit !== undefined ? { foto_nit } : {}),
        ...(foto_cedula !== undefined ? { foto_cedula } : {}),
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
