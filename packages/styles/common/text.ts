import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';
import { typography } from '../tokens/typography';

export const createTextStyles = (p: Palette) =>
  StyleSheet.create({
  // Texto base con fuente bold
  base: {
    color: p.colors.text.primary,
    fontFamily: typography.fontFamily.bold,
  },
  
  // Texto para botones
  button: {
    color: p.colors.text.primary,
    fontFamily: typography.fontFamily.medium,
    textAlign: 'center',
  },
  
  // Título genérico
  title: {
    color: p.colors.text.primary,
  },
  
  // Título del header principal (grande)
  titleHeader: {
    fontSize: typography.fontSize.xxl,
    color: p.colors.text.primary,
    fontWeight: typography.fontWeight.bold,
    flex: 1,
    textAlign: 'center',
  },
  
  // Texto de bienvenida
  welcome: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
  },
  
  // Subtexto de bienvenida
  welcomeSub: {
    fontSize: typography.fontSize.lg,
    color: p.colors.text.tertiary,
    marginBottom: 20,
  },
});

export type TextStyles = ReturnType<typeof createTextStyles>;
