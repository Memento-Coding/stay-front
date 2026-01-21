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
    image: {
      height: 400 * scale,
    },
    title: {
      size: 40 * scale,
      top: 69 * scale,
      left: 22 * scale,
      width: 233 * scale,
      height: 160 * scale,
      lineHeight: 42 * scale,
    },
    button: {
      width: 328 * scale,
      height: 52 * scale,
      bottom: 45 * scale,
      left: (width - 328 * scale) / 2,
      padding: 10 * scale,
      borderRadius: 10 * scale, 
      gap: 10 * scale,
    },
    paginationDotsContainer: {
      left: (width - 84 * scale) / 2,
      bottom: 117 * scale,
      width: 84 * scale,
      height: 18 * scale,
    },
    paginationDots: {
      width: 18 * scale,
      height: 18 * scale,
      spacing: 15 * scale,
      
    },
    textButtonSize: {
      fontSize: 16 * scale,
    }
  };
}
