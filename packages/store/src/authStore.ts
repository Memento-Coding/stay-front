import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { StateStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Usuario, AuthTokens } from '@stay/auth';

/**
 * Motor de almacenamiento seguro personalizado:
 * Utiliza expo-secure-store si está disponible en el entorno nativo,
 * con fallback transparente a AsyncStorage (para web o si excede tamaño).
 */
const createCustomSecureStorage = (): StateStorage => {
  let secureStoreModule: typeof import('expo-secure-store') | null = null;
  try {
    secureStoreModule = require('expo-secure-store');
  } catch {
    secureStoreModule = null;
  }

  return {
    getItem: async (name: string): Promise<string | null> => {
      if (secureStoreModule) {
        try {
          const isAvailable = await secureStoreModule.isAvailableAsync?.();
          if (isAvailable !== false) {
            const val = await secureStoreModule.getItemAsync(name);
            if (val !== null) return val;
          }
        } catch {
          // Si falla o no se encuentra en SecureStore, busca en AsyncStorage
        }
      }
      return AsyncStorage.getItem(name);
    },
    setItem: async (name: string, value: string): Promise<void> => {
      if (secureStoreModule) {
        try {
          const isAvailable = await secureStoreModule.isAvailableAsync?.();
          if (isAvailable !== false) {
            await secureStoreModule.setItemAsync(name, value);
            return;
          }
        } catch {
          // Si excede el límite de tamaño de SharedPreferences en Android o falla, fallback a AsyncStorage
        }
      }
      await AsyncStorage.setItem(name, value);
    },
    removeItem: async (name: string): Promise<void> => {
      if (secureStoreModule) {
        try {
          await secureStoreModule.deleteItemAsync(name);
        } catch {
          // Ignorar error al borrar
        }
      }
      await AsyncStorage.removeItem(name);
    },
  };
};

/**
 * Estado de autenticación persistente del usuario.
 */
export interface AuthState {
  /** Booleano que indica si el usuario está autenticado. */
  isAuthenticated: boolean;
  /** Datos del usuario autenticado (objeto o null). */
  userData: Usuario | null;
  /** Token de autenticación del usuario (string o null). */
  userToken: string | null;

  /** Alias para retrocompatibilidad con el resto del monorepo */
  usuario: Usuario | null;
  tokens: AuthTokens | null;
  /** true cuando ya se rehidrató desde el almacenamiento persistente. */
  hydrated: boolean;

  /**
   * Acción principal de login: guarda datos, token y cambia isAuthenticated a true.
   */
  login: (userData: Usuario | null, token: string | AuthTokens | null) => void;

  /**
   * Acción principal de logout: limpia datos, token y cambia isAuthenticated a false.
   */
  logout: () => void;

  /** Guarda la sesión tras un login/registro exitoso (retrocompatibilidad). */
  setSession: (usuario: Usuario | null, tokens: AuthTokens) => void;
  /** Actualiza solo el perfil del usuario (p.ej. tras editar datos). */
  setUsuario: (usuario: Usuario | null) => void;
  /**
   * Actualiza solo la foto de perfil del usuario en memoria (y persiste).
   * `url` es la URL lista para pintar (firmada/directa) o null para quitarla.
   * Al ser la única fuente del avatar, el cambio se refleja en toda la app.
   */
  setFotoPerfil: (url: string | null) => void;
  /** Cierra sesión y limpia los datos persistidos (retrocompatibilidad). */
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      userData: null,
      userToken: null,

      usuario: null,
      tokens: null,
      hydrated: false,

      login: (userData, token) => {
        const tokenStr = typeof token === 'string' ? token : token?.accessToken ?? null;
        const tokensObj =
          typeof token === 'string'
            ? { accessToken: token, idToken: token, refreshToken: token }
            : token ?? null;

        set({
          isAuthenticated: true,
          userData,
          userToken: tokenStr,
          usuario: userData,
          tokens: tokensObj,
        });
      },

      logout: () =>
        set({
          isAuthenticated: false,
          userData: null,
          userToken: null,
          usuario: null,
          tokens: null,
        }),

      setSession: (usuario, tokens) =>
        set({
          isAuthenticated: Boolean(tokens?.accessToken),
          userData: usuario,
          userToken: tokens?.accessToken ?? null,
          usuario,
          tokens,
        }),

      setUsuario: (usuario) =>
        set({
          userData: usuario,
          usuario,
        }),

      setFotoPerfil: (url) =>
        set((state) => {
          if (!state.usuario) return {};
          const updated = { ...state.usuario, foto_perfil: url };
          return { usuario: updated, userData: updated };
        }),

      clearSession: () =>
        set({
          isAuthenticated: false,
          userData: null,
          userToken: null,
          usuario: null,
          tokens: null,
        }),
    }),
    {
      name: 'stay.auth',
      storage: createJSONStorage(() => createCustomSecureStorage()),
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        userData: state.userData,
        userToken: state.userToken,
        usuario: state.usuario,
        tokens: state.tokens,
      }),
      onRehydrateStorage: () => {
        return (state) => {
          const hasToken = Boolean(state?.userToken || state?.tokens?.accessToken);
          useAuthStore.setState({
            hydrated: true,
            isAuthenticated: Boolean(state?.isAuthenticated ?? hasToken),
          });
        };
      },
    },
  ),
);
