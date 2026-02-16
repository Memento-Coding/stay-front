import { StyleSheet } from 'react-native';
import baseStyles from '../../../styles';
import { useResponsiveSizes } from './hooks/useResponsiveSizes';

const verifyEmailColors = {
  accent: '#F58A07',
  inputBorder: '#E5E7EB',
  inputBackground: '#FFFFFF',
} as const;

export function useVerifyEmailCodeStyles() {
  const sizes = useResponsiveSizes();

  return StyleSheet.create({
    ...baseStyles,
    container: {
      ...baseStyles.container,
      paddingHorizontal: sizes.container.paddingHorizontal,
      paddingTop: sizes.container.paddingTop,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    backArrow: {
      ...baseStyles.text,
      fontSize: sizes.backArrow.size,
      width: sizes.backArrow.width,
    },
    title: {
      ...baseStyles.text,
      fontSize: sizes.title.size,
      lineHeight: sizes.title.lineHeight,
      letterSpacing: sizes.title.letterSpacing,
      marginBottom: sizes.title.marginBottom,
      marginTop: sizes.title.marginTop,
      textAlign: 'center',
      alignSelf: 'center',
    },
    subtitle: {
      ...baseStyles.paragraph,
      fontSize: sizes.subtitle.size,
      lineHeight: sizes.subtitle.lineHeight,
      maxWidth: sizes.subtitle.maxWidth,
      marginBottom: sizes.subtitle.marginBottom,
      textAlign: 'center',
      alignSelf: 'center',
    },
    codeContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: sizes.codeContainer.gap,
      marginBottom: sizes.codeContainer.marginBottom,
    },
    codeInput: {
      ...baseStyles.codeInput,
      width: sizes.codeInput.width,
      height: sizes.codeInput.height,
      borderWidth: sizes.codeInput.borderWidth,
      borderRadius: sizes.codeInput.borderRadius,
      fontSize: sizes.codeInput.size,
      paddingVertical: sizes.codeInput.paddingVertical,
      paddingHorizontal: sizes.codeInput.paddingHorizontal,
      includeFontPadding: sizes.codeInput.includeFontPadding,
    },
    resendText: {
      ...baseStyles.label,
      fontSize: sizes.resendText.size,
      lineHeight: sizes.resendText.lineHeight,
      marginBottom: sizes.resendText.marginBottom,
      textAlign: 'center',
    },
    expirationText: {
      ...baseStyles.paragraph,
      fontSize: sizes.expirationText.size,
      lineHeight: sizes.expirationText.lineHeight,
      maxWidth: sizes.expirationText.maxWidth,
      textAlign: 'center',
      alignSelf: 'center',
    },
    buttonContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    button: {
      ...baseStyles.buttonForm,
      height: sizes.button.height,
      borderRadius: sizes.button.borderRadius,
      alignItems: 'center',
      justifyContent: 'center',
      shadowOpacity: sizes.button.shadowOpacity,
      shadowRadius: sizes.button.shadowRadius,
      shadowOffset: sizes.button.shadowOffset,
      elevation: sizes.button.elevation,
      marginBottom: sizes.button.marginBottom,
    },
    textButton: {
      ...baseStyles.textButton,
      fontSize: sizes.textButton.size,
      color: '#FFFFFF',
    },
  });
}
