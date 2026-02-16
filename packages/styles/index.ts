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
  btnLogin: {
    backgroundColor: colors.secondary,
  },
  title: {
    color: colors.text.primary,
  },
  googleButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',

    // opcional
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  iconContainerStyles: {
    borderWidth: 1,
    borderColor: colors.tertiary,
  },
  iconStyles: {
    color: colors.tertiary,
  },
  paragraph: {
    color: colors.surfaceOpacity,
    fontFamily: 'Poppins_400Regular',
  },
  label: {
    fontFamily: 'Poppins_500Medium',
    color: colors.tertiary,
  },
  input: {
    borderColor: colors.surfaceOpacity,
    backgroundColor: colors.surface,
    fontFamily: 'Poppins_400Regular',
  },
  buttonForm: {
    backgroundColor: colors.primary,
  },
  backArrow: {
    color: colors.surface,
  },
  codeInput: {
    color: colors.text.secondary,
    fontFamily: 'Poppins_700Bold',
    textAlign: 'center',
    textAlignVertical: 'center',
    borderColor: colors.surfaceOpacity,
    backgroundColor: colors.surface,
  }
});

export default styles;

