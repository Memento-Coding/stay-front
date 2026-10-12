export const colors = {
  primary: '#00A4FD',
  secondary: '#0AD7EA',
  tertiary: '#1CF8B2',
  background: '#03113D',
  surface: '#ffffff',
  surfaceOpacity: '#ffffff99',
  error: '#b00020',
  button: '#03113D',
  border: '#E5E7EB',
  text: {
    primary: '#ffffff',
    secondary: '#000000',
    tertiary: '#7D848D',
  },
} as const;

/**
 * Paleta del tema "Celestial Navigator" para las vistas de Propietario.
 * Fondo midnight con pila de superficies tonales (sin bordes de 1px) y
 * acentos neón como balizas de navegación.
 */
export const ownerColors = {
  // Pila de superficies (de más profundo a más elevado).
  surface: '#020F3B',
  surfaceContainerLow: '#0B1843',
  surfaceContainer: '#0F1C47',
  surfaceBright: '#2B3762',
  surfaceContainerHighest: '#26325E',

  // Acentos neón.
  primary: '#0AD7EA',
  primaryContainer: '#0AD7EA',
  secondary: '#1CF8B2',
  secondaryContainer: '#00A574',

  // Estados.
  success: '#1CF8B2',
  warning: '#FACC15',
  danger: '#E53935',
  dangerSoft: '#FDA4A4',

  // Texto.
  onSurface: '#FFFFFF',
  onSurfaceVariant: '#BAC9CB',
  onPrimary: '#00363C',
  onSecondaryContainer: '#E6FFF4',

  // Bordes "fantasma" (apenas perceptibles).
  ghostBorder: 'rgba(59, 73, 75, 0.15)',
  glass: 'rgba(43, 55, 98, 0.6)',
} as const;
