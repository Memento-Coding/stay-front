import { useColorScheme } from 'react-native';
import { useThemeStore } from './themeStore';

/**
 * Devuelve el esquema de color efectivo ('light' | 'dark') a partir del modo
 * elegido por el usuario. Cuando el modo es 'system' se resuelve con el
 * esquema del sistema operativo (null/undefined → 'light').
 */
export function useEffectiveScheme(): 'light' | 'dark' {
  const mode = useThemeStore((state) => state.mode);
  const systemScheme = useColorScheme();

  if (mode === 'system') {
    return systemScheme === 'dark' ? 'dark' : 'light';
  }

  return mode;
}
