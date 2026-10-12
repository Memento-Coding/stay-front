export const typography = {
  fontFamily: {
    bold: 'Poppins_700Bold',
    semiBold: 'Poppins_600SemiBold',
    medium: 'Poppins_500Medium',
    regular: 'Poppins_400Regular',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 36,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
  },
} as const;

export type Typography = typeof typography;
