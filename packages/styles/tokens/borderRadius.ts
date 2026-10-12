export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 999,
  circle: (size: number) => size / 2,
} as const;

export type BorderRadius = typeof borderRadius;
