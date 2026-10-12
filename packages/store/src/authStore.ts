import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Usuario, AuthTokens } from '@stay/auth';

/**
 * Estado de sesión del usuario (client state).
 * Se persiste en AsyncStorage para sobrevivir reinicios de la app.
 */
export interface AuthState {
  usuario: Usuario | null;
  tokens: AuthTokens | null;
  /** true cuando ya se rehidrató desde AsyncStorage. */
  hydrated: boolean;
  /** Deriva si hay una sesión activa a partir del accessToken. */
  isAuthenticated: () => boolean;
  /** Guarda la sesión tras un login/registro exitoso. */
  setSession: (usuario: Usuario | null, tokens: AuthTokens) => void;
  /** Actualiza solo el perfil del usuario (p.ej. tras editar datos). */
  setUsuario: (usuario: Usuario | null) => void;
  /** Cierra sesión y limpia los datos persistidos. */
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      usuario: null,
      tokens: null,
      hydrated: false,

      isAuthenticated: () => Boolean(get().tokens?.accessToken),

      setSession: (usuario, tokens) => set({ usuario, tokens }),

      setUsuario: (usuario) => set({ usuario }),

      clearSession: () => set({ usuario: null, tokens: null }),
    }),
    {
      name: 'stay.auth',
      storage: createJSONStorage(() => AsyncStorage),
      // Solo persistimos los datos, no las funciones ni la bandera de hidratación.
      partialize: (state) => ({ usuario: state.usuario, tokens: state.tokens }),
      onRehydrateStorage: () => {
        // Se ejecuta cuando termina de leer AsyncStorage.
        return () => {
          useAuthStore.setState({ hydrated: true });
        };
      },
    },
  ),
);
