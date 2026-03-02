import { StyleSheet } from 'react-native';
import { colors } from '../colors';
import { typography } from '../tokens/typography';

export const textStyles = StyleSheet.create({
  // Texto base con fuente bold
  base: {
    color: colors.text.primary,
    fontFamily: typography.fontFamily.bold,
  },
  
  // Texto para botones
  button: {
    color: colors.text.primary,
    fontFamily: typography.fontFamily.medium,
    textAlign: 'center',
  },
  
  // Título genérico
  title: {
    color: colors.text.primary,
  },
  
  // Título del header principal (grande)
  titleHeader: {
    fontSize: typography.fontSize.xxl,
    color: colors.text.primary,
    fontWeight: typography.fontWeight.bold,
    flex: 1,
    textAlign: 'center',
  },
  
  // Texto de bienvenida
  welcome: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  
  // Subtexto de bienvenida
  welcomeSub: {
    fontSize: typography.fontSize.lg,
    color: colors.text.tertiary,
    marginBottom: 20,
  },
});
