import { StyleSheet } from 'react-native';
import { colors } from './colors';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
  },
  text: {
    color: colors.tertiary,
  },
  button: {
    backgroundColor: colors.secondary,
    padding: 10,
    borderRadius: 5,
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
  }
});

export default styles;

