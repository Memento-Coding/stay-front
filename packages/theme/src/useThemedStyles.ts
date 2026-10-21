import { useMemo } from 'react';
import { useTheme } from './useTheme';
import type { Palette } from './ThemeProvider';

export function useThemedStyles<T>(factory: (palette: Palette) => T): T {
  const { palette } = useTheme();
  return useMemo(() => factory(palette), [palette]);
}
