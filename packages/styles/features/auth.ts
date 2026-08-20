import { StyleSheet } from 'react-native';
import { colors } from '../colors';

/**
 * Estilos específicos para las pantallas de autenticación (login/register)
 */
export const authStyles = StyleSheet.create({
  // Botón de login específico
  btnLogin: {
    backgroundColor: colors.secondary,
  },
  
  // Botón de Google
  googleButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
});
