import { useWindowDimensions } from 'react-native';

const FIGMA_WIDTH = 375;
const FIGMA_HEIGHT = 812;

export function useResponsiveSizes() {
  const { width, height } = useWindowDimensions();
  const scaleWidth = width / FIGMA_WIDTH;
  const scaleHeight = height / FIGMA_HEIGHT;
  const scale = Math.min(scaleWidth, scaleHeight);

  return {
    scale,
    backArrow: {
      size: 24 * scale,
      width: 24 * scale,
    },
    container: {
      flex: 1,
      paddingHorizontal: 24 * scale,
      paddingTop: 40 * scale,
    },
    title: {
      size: 28 * scale,
      lineHeight: 34 * scale,
      letterSpacing: -0.05 * scale,
      marginBottom: 12 * scale,
      marginTop: 32 * scale,
    },
    subtitle: {
      size: 16 * scale,
      lineHeight: 24 * scale,
      maxWidth: 300 * scale,
      marginBottom: 32 * scale,
    },
    codeContainer: {
      gap: 8 * scale,
      marginBottom: 24 * scale,
    },
    codeInput: {
      width: 48 * scale,
      height: 56 * scale,
      borderWidth: 1 * scale,
      borderRadius: 12 * scale,
      size: 24 * scale,
      paddingVertical: 0,
      paddingHorizontal: 0,
      includeFontPadding: false,
    },
    resendText: {
      size: 14 * scale,
      lineHeight: 20 * scale,
      marginBottom: 8 * scale,
    },
    expirationText: {
      size: 13 * scale,
      lineHeight: 18 * scale,
      maxWidth: 300 * scale,
    },
    button: {
      height: 56 * scale,
      borderRadius: 12 * scale,
      shadowOpacity: 0.25 * scale,
      shadowRadius: 4 * scale,
      shadowOffset: { width: 0, height: 6 * scale },
      elevation: 4 * scale,
      marginBottom: 24 * scale,
    },
    textButton: {
      size: 16 * scale,
    },
  };
}