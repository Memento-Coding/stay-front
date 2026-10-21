import React, { createContext, useMemo, type ReactNode } from 'react';
import { useEffectiveScheme } from './useEffectiveScheme';
import { useThemeStore, type ThemeMode } from './themeStore';

export type Palette = Record<string, any>;

export interface ThemeContextValue {
  scheme: 'light' | 'dark';
  palette: Palette;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);

export function ThemeProvider({
  getPalette,
  children,
}: {
  getPalette: (scheme: 'light' | 'dark') => Palette;
  children: ReactNode;
}) {
  const scheme = useEffectiveScheme();
  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);

  const palette = useMemo(() => getPalette(scheme), [scheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ scheme, palette, mode, setMode }),
    [scheme, palette, mode, setMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
