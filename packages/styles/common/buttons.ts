import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';

export const createButtonStyles = (p: Palette) =>
  StyleSheet.create({
  // Botón base
  base: {
    backgroundColor: p.colors.button,
  },
  
  // Botón de login
  login: {
    backgroundColor: p.colors.secondary,
  },
  
  // Botón de Google (circular)
  google: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: p.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: p.colors.border,
  },
});

export type ButtonStyles = ReturnType<typeof createButtonStyles>;
