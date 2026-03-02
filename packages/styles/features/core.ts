import { StyleSheet } from 'react-native';
import { colors } from '../colors';
import { typography } from '../tokens/typography';

/**
 * Estilos específicos para la pantalla principal (Core)
 */
export const coreStyles = StyleSheet.create({
  // Container principal del core con padding
  containerCore: {
    flex: 1,
    paddingTop: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.background,
  },
  
  // Header del core
  header: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  
  // Título del header
  titleHeader: {
    fontSize: typography.fontSize.xxl,
    color: colors.text.primary,
    fontWeight: typography.fontWeight.bold,
    flex: 1,
    textAlign: 'center',
  },
  
  // Avatar
  avatar: {
    borderRadius: 25,
    backgroundColor: colors.surfaceOpacity,
  },
  
  // Texto de bienvenida
  welcomeText: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  
  // Subtexto de bienvenida
  welcomeSubText: {
    fontSize: typography.fontSize.lg,
    color: colors.text.tertiary,
    marginBottom: 20,
  },
});
