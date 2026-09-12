import { StyleSheet } from 'react-native';
import { colors } from '../colors';

/**
 * Estilos específicos para la pantalla principal (Core)
 * Los estilos comunes (containers, text, headers) se importan desde common/
 */
export const coreStyles = StyleSheet.create({
  // Avatar
  avatar: {
    borderRadius: 25,
    backgroundColor: colors.surfaceOpacity,
  },
});
