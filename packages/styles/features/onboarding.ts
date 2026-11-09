import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';

/**
 * Estilos específicos para las pantallas de onboarding
 */
export const createOnboardingStyles = (p: Palette) =>
  StyleSheet.create({
    // Dot seleccionado en la paginación
    selectedDot: {
      color: p.colors.button,
    },

    // Dot no seleccionado en la paginación
    unselectedDot: {
      color: p.colors.surfaceOpacity,
    },
  });

export type OnboardingStyles = ReturnType<typeof createOnboardingStyles>;
