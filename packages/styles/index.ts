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
  header: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  welcomeSubText: {
    fontSize: 18,
    color: colors.text.tertiary,
    marginBottom: 20,
  },
  titleHeader: {
    fontSize: 36,
    color: colors.text.primary,
    fontWeight: 'bold',
    flex: 1, 
    textAlign: 'center'
  },
  avatar: {
    borderRadius: 25,
    backgroundColor: colors.surfaceOpacity,
  },
  containerCore: {
    flex: 1,
    paddingTop: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.background,
  },
});

export default styles;

