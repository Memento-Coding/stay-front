import { useMemo } from 'react';
import { useTheme } from './useTheme';

/**
 * Aplica una factory de estilos a la paleta efectiva del tema.
 *
 * Es genérico sobre el tipo de paleta (`P`) que la factory declara, de modo
 * que factories tipadas con la `Palette` estructural de `@stay/styles`
 * (`{ colors, ownerColors }`) encajan sin fricción. La paleta que inyecta el
 * `ThemeProvider` (vía `getPalette`) es la fuente de verdad en runtime, por lo
 * que se adapta al `P` esperado por la factory.
 */
export function useThemedStyles<P, T>(factory: (palette: P) => T): T {
  const { palette } = useTheme();
  return useMemo(() => factory(palette as P), [palette]);
}
