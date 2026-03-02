import { StyleSheet } from 'react-native';
import { colors } from '../colors';

/**
 * Estilos específicos para las pantallas de onboarding
 */
export const onboardingStyles = StyleSheet.create({
  // Dot seleccionado en la paginación
  selectedDot: {
    color: colors.button,
  },
  
  // Dot no seleccionado en la paginación
  unselectedDot: {
    color: colors.surfaceOpacity,
  },
});
