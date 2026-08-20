import { StyleSheet } from 'react-native';
import { colors } from '../colors';

/**
 * Estilos específicos para las pantallas de autenticación (login/register)
 * El estilo del botón de Google se centraliza en common/buttons.ts (buttonStyles.google)
 */
export const authStyles = StyleSheet.create({
  // Container principal de las vistas de auth
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    backgroundColor: colors.background,
  },

  // Botón de login específico
  btnLogin: {
    backgroundColor: colors.secondary,
  },
});
