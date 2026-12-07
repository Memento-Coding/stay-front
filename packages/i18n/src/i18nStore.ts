import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';

export type Idioma = 'es' | 'en';
export type ModoIdioma = Idioma | 'system';

export interface I18nState {
  /** Idioma elegido por el usuario; 'system' sigue el idioma del teléfono. */
  modo: ModoIdioma;
  setModo: (modo: ModoIdioma) => void;
}

export const useI18nStore = create<I18nState>()(
  persist(
    (set) => ({
      modo: 'system',
      setModo: (modo) =>
        modo === 'es' || modo === 'en' || modo === 'system' ? set({ modo }) : undefined,
    }),
    {
      name: 'stay.idioma',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ modo: state.modo }),
    },
  ),
);

/** Idioma del teléfono: inglés solo si el primer idioma preferido es inglés. */
export function idiomaDelSistema(): Idioma {
  try {
    return getLocales()[0]?.languageCode === 'en' ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

export function resolverIdioma(modo: ModoIdioma): Idioma {
  return modo === 'system' ? idiomaDelSistema() : modo;
}

/** Idioma efectivo fuera de React (formatters, alertas, hooks de datos). */
export function getIdioma(): Idioma {
  return resolverIdioma(useI18nStore.getState().modo);
}

/** Locale BCP 47 para Intl según el idioma efectivo. */
export function localeDe(idioma: Idioma): string {
  return idioma === 'en' ? 'en-US' : 'es-CO';
}
