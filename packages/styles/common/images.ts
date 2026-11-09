import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';

export const createImageStyles = (p: Palette) =>
  StyleSheet.create({
  // Imagen base para fondos
  base: {
    flex: 1,
    width: '100%',
    height: '100%',
    opacity: 0.8,
  },
  
  // Avatar circular
  avatar: {
    borderRadius: 25,
    backgroundColor: p.colors.surfaceOpacity,
  },
});

export type ImageStyles = ReturnType<typeof createImageStyles>;
