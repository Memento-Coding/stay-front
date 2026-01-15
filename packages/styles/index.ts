// @ts-expect-error: React Native types are not recognized in this context
import { StyleSheet } from 'react-native';
import { colors } from './colors';

const styles = StyleSheet.create({

  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
  text: {
    color: colors.text.primary,
    fontFamily: 'Poppins_700Bold',
  },
  textButton: {
    color: colors.text.primary,
    fontFamily: 'Poppins_500Medium',
    textAlign: 'center',
  },
  button: {
    backgroundColor: colors.button,
  },
  pagerView: {
    flex: 1,
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
    opacity: 0.8
  },
  selectedDot : {
    color: colors.button
  },
  unselectedDot : {
    color: colors.surfaceOpacity,
  },
  
});

export default styles;
