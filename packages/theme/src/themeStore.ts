import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeState {
  /** Modo de tema elegido por el usuario. */
  mode: ThemeMode;
  /** true cuando ya se rehidrató desde AsyncStorage. */
  hydrated: boolean;
  /** Actualiza el modo de tema. */
  setMode: (mode: ThemeMode) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: 'system',
      hydrated: false,

      setMode: (mode) =>
        mode === 'light' || mode === 'dark' || mode === 'system'
          ? set({ mode })
          : undefined,
    }),
    {
      name: 'stay.theme',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ mode: state.mode }),
      onRehydrateStorage: () => {
        return () => {
          useThemeStore.setState({ hydrated: true });
        };
      },
    },
  ),
);
