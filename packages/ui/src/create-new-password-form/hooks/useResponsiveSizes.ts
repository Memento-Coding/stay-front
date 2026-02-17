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
      marginTop: 24 * scale,
      marginBottom: 12 * scale,
    },
    text: {
      size: 16 * scale,
      lineHeight: 24 * scale,
      maxWidth: 300 * scale,
      marginBottom: 32 * scale,
    },
    fieldContainer: {
      marginBottom: 16 * scale,
    },
    label: {
      size: 14 * scale,
      lineHeight: 20 * scale,
      marginBottom: 8 * scale,
    },
    input: {
      size: 16 * scale,
      height: 52 * scale,
      borderWidth: 1 * scale,
      borderRadius: 12 * scale,
      paddingHorizontal: 16 * scale,
    },
    eyeIcon: {
      size: 24 * scale,
      right: 16 * scale,
    },
    strengthContainer: {
      marginTop: 12 * scale,
      marginBottom: 24 * scale,
    },
    strengthLabelRow: {
      marginBottom: 8 * scale,
    },
    strengthLabel: {
      size: 14 * scale,
      lineHeight: 20 * scale,
    },
    strengthValue: {
      size: 14 * scale,
      lineHeight: 20 * scale,
    },
    progressBar: {
      height: 6 * scale,
      borderRadius: 3 * scale,
      marginBottom: 8 * scale,
    },
    requirementsRow: {
      gap: 16 * scale,
    },
    checkIcon: {
      size: 16 * scale,
      marginRight: 4 * scale,
    },
    requirementText: {
      size: 14 * scale,
      lineHeight: 20 * scale,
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
