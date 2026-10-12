import { StyleSheet } from 'react-native';
import { colors } from '../colors';

export const imageStyles = StyleSheet.create({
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
    backgroundColor: colors.surfaceOpacity,
  },
});
