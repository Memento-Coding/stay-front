import { StyleSheet } from 'react-native';
import { colors } from '../colors';

export const buttonStyles = StyleSheet.create({
  // Botón base
  base: {
    backgroundColor: colors.button,
  },
  
  // Botón de login
  login: {
    backgroundColor: colors.secondary,
  },
  
  // Botón de Google (circular)
  google: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
});
