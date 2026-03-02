import { StyleSheet } from 'react-native';
import { colors } from '../colors';

export const containerStyles = StyleSheet.create({
  // Container base - Contenedor principal genérico
  base: {
    backgroundColor: colors.background,
    flex: 1,
  },
  
  // Container con padding para contenido principal
  withPadding: {
    flex: 1,
    paddingTop: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.background,
  },
  
  // Container para PagerView
  pagerView: {
    flex: 1,
  },
  
  // Header container
  header: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
});
