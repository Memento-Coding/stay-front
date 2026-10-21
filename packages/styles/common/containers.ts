import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';

export const createContainerStyles = (p: Palette) =>
  StyleSheet.create({
  // Container base - Contenedor principal genérico
  base: {
    backgroundColor: p.colors.background,
    flex: 1,
  },
  
  // Container con padding para contenido principal
  withPadding: {
    flex: 1,
    paddingTop: 10,
    paddingHorizontal: 20,
    backgroundColor: p.colors.background,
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

export type ContainerStyles = ReturnType<typeof createContainerStyles>;
