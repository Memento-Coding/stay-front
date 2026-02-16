import { useWindowDimensions } from 'react-native';
import { text } from 'stream/consumers';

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
    iconFrame: {
      width: 80 * scale,
      height: 80 * scale,
      borderRadius: 24 * scale,
      marginBottom: 32 * scale,
      marginTop: 70 * scale,
    },
    icon: {
      width: 40 * scale,
      height: 40 * scale,
    },
    title: {
      size: 28 * scale,
      lineHeight: 34 * scale,
      letterSpacing: -0.05 * scale,
      marginBottom: 12 * scale,
      maxWidth: 300 * scale,
    },
    text: {
      size: 16 * scale,
      lineHeight: 24 * scale,
      maxWidth: 300 * scale,
      marginBottom: 32 * scale,
    },
    fieldContainer:{
      marginBottom: 32 * scale,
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
    goToBackText: {
      size: 14 * scale,
      lineHeight: 20 * scale,
    }
  };
}