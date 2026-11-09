import { useEffect } from 'react';
import { AccessibilityInfo, StyleSheet, type ViewStyle, type StyleProp } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';
import { useTheme } from '@stay/theme';
import { borderRadius as radii } from '@stay/styles';

export interface SkeletonProps {
  /** Ancho del bloque (número o porcentaje). Por defecto '100%'. */
  width?: number | `${number}%`;
  /** Alto del bloque. Por defecto 16. */
  height?: number;
  /** Radio de borde. Por defecto `borderRadius.md`. */
  radius?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Bloque de carga estructural (reemplaza spinners por placeholders con la
 * forma del contenido real). Pulsa la opacidad (prop del compositor) y respeta
 * `prefers-reduced-motion`: si el usuario reduce movimiento, se muestra estático.
 *
 * El color sale de la paleta activa (`surfaceTintStrong`), por lo que responde
 * al modo claro/oscuro sin configuración.
 */
export function Skeleton({ width = '100%', height = 16, radius = radii.md, style }: SkeletonProps) {
  const { palette } = useTheme();
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled || reduce) return;
      opacity.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
    });
    return () => {
      cancelled = true;
      cancelAnimation(opacity);
    };
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.base,
        { width, height, borderRadius: radius, backgroundColor: palette.colors.surfaceTintStrong },
        animatedStyle,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
