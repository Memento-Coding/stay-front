import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';

/**
 * Estilos específicos para la pantalla principal (Core)
 * Los estilos comunes (containers, text, headers) se importan desde common/
 */
export const createCoreStyles = (p: Palette) =>
  StyleSheet.create({
    // Avatar
    avatar: {
      borderRadius: 25,
      backgroundColor: p.colors.surfaceOpacity,
    },
  });

export type CoreStyles = ReturnType<typeof createCoreStyles>;
