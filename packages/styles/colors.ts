/**
 * Paletas de color duales (clara / oscura) para @stay/styles.
 *
 * Cada variante de una paleta expone EXACTAMENTE el mismo set de claves; el
 * tipo (`AppColors` / `OwnerColors`) lo garantiza: si una variante omite una
 * clave presente en la otra, el type-check falla (AC-12).
 *
 * RNF-1: las variantes oscuras (`colorsDark` / `ownerColorsDark`) son copia
 * textual de los valores actuales; el modo oscuro debe quedar pixel-idéntico.
 */

export interface AppColors {
  primary: string;
  secondary: string;
  tertiary: string;
  background: string;
  surface: string;
  surfaceOpacity: string;
  error: string;
  button: string;
  border: string;
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
  // Tokens de tinte (antes literales hex en pantallas).
  surfaceTint: string;
  surfaceTintStrong: string;
  surfaceTintActive: string;
  borderTint: string;
  overlayTint: string;
  warning: string;
  dangerAccent: string;
  dangerSoft: string;
  cardTint: string;
  cardBorder: string;
  menuTint: string;
  menuBorder: string;
  iconBoxTint: string;
  avatarTint: string;
  avatarBorder: string;
  roleTint: string;
  dangerTint: string;
  dangerBorder: string;
}

export interface OwnerColors {
  surface: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceBright: string;
  surfaceContainerHighest: string;
  primary: string;
  primaryContainer: string;
  secondary: string;
  secondaryContainer: string;
  success: string;
  warning: string;
  danger: string;
  dangerSoft: string;
  onSurface: string;
  onSurfaceVariant: string;
  onPrimary: string;
  onSecondaryContainer: string;
  ghostBorder: string;
  glass: string;
  // Tokens de tinte (antes literales rgba/hex en owner.ts y pantallas).
  badgeSuccessTint: string;
  modalOverlay: string;
  tagBg: string;
  tagBgAccent: string;
  modalDangerText: string;
}

export interface Palette {
  colors: AppColors;
  ownerColors: OwnerColors;
}

// ===== APP (viajero) =====

const colorsDark: AppColors = {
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
  // Tintes (dark = copia textual del literal actual de la pantalla, RNF-1).
  surfaceTint: '#ffffff10',
  surfaceTintStrong: '#ffffff12',
  surfaceTintActive: '#ffffff22',
  borderTint: '#ffffff33',
  overlayTint: '#03113D33',
  warning: '#FFB300',
  dangerAccent: '#FF5A5F',
  dangerSoft: '#ff8a8a',
  cardTint: 'rgba(255,255,255,0.05)',
  cardBorder: 'rgba(255,255,255,0.1)',
  menuTint: 'rgba(255,255,255,0.03)',
  menuBorder: 'rgba(255,255,255,0.06)',
  iconBoxTint: 'rgba(255,255,255,0.06)',
  avatarTint: 'rgba(0,164,253,0.15)',
  avatarBorder: 'rgba(0,164,253,0.4)',
  roleTint: 'rgba(28,248,178,0.12)',
  dangerTint: 'rgba(255,90,95,0.1)',
  dangerBorder: 'rgba(255,90,95,0.35)',
};

/**
 * Paleta clara "Celestial Navigator" (RF-10). Mismas claves que la oscura,
 * ajustada para legibilidad sobre fondo claro manteniendo la identidad.
 */
const colorsLight: AppColors = {
  primary: '#007CC7',
  secondary: '#0892A5',
  tertiary: '#0E9F6E',
  background: '#F4F7FB',
  surface: '#FFFFFF',
  surfaceOpacity: '#FFFFFFCC',
  error: '#B00020',
  button: '#007CC7',
  border: '#D4DBE6',
  text: {
    primary: '#0B1B33',
    secondary: '#1F2937',
    tertiary: '#5B6472',
  },
  surfaceTint: 'rgba(0,0,0,0.04)',
  surfaceTintStrong: 'rgba(0,0,0,0.06)',
  surfaceTintActive: 'rgba(0,0,0,0.10)',
  borderTint: 'rgba(0,0,0,0.12)',
  overlayTint: 'rgba(11,27,51,0.08)',
  warning: '#B8860B',
  dangerAccent: '#D32F2F',
  dangerSoft: '#D32F2F',
  cardTint: 'rgba(0,0,0,0.04)',
  cardBorder: 'rgba(0,0,0,0.08)',
  menuTint: 'rgba(0,0,0,0.03)',
  menuBorder: 'rgba(0,0,0,0.06)',
  iconBoxTint: 'rgba(0,0,0,0.06)',
  avatarTint: 'rgba(0,124,199,0.12)',
  avatarBorder: 'rgba(0,124,199,0.4)',
  roleTint: 'rgba(14,159,110,0.14)',
  dangerTint: 'rgba(211,47,47,0.1)',
  dangerBorder: 'rgba(211,47,47,0.35)',
};

// ===== OWNER (tema "Celestial Navigator") =====

/**
 * Paleta del tema "Celestial Navigator" para las vistas de Propietario.
 * Fondo midnight con pila de superficies tonales (sin bordes de 1px) y
 * acentos neón como balizas de navegación.
 */
const ownerColorsDark: OwnerColors = {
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

  // Tintes (dark = copia textual del literal actual, RNF-1).
  badgeSuccessTint: 'rgba(28, 248, 178, 0.14)',
  modalOverlay: 'rgba(2, 10, 50, 0.75)',
  tagBg: 'rgba(2, 15, 59, 0.7)',
  tagBgAccent: 'rgba(10, 215, 234, 0.2)',
  modalDangerText: '#7F1D1D',
};

/**
 * Variante clara del tema owner: pila de superficies invertida (de clara a
 * ligeramente tonal), acentos neón oscurecidos para contraste y `onX`
 * recalculados.
 */
const ownerColorsLight: OwnerColors = {
  surface: '#F4F7FB',
  surfaceContainerLow: '#FFFFFF',
  surfaceContainer: '#EEF3FA',
  surfaceBright: '#E2EAF4',
  surfaceContainerHighest: '#FFFFFF',

  primary: '#0892A5',
  primaryContainer: '#0892A5',
  secondary: '#0E9F6E',
  secondaryContainer: '#C7F2E2',

  success: '#0E9F6E',
  warning: '#B8860B',
  danger: '#D32F2F',
  dangerSoft: '#F3B4B4',

  onSurface: '#0B1B33',
  onSurfaceVariant: '#4B5563',
  onPrimary: '#FFFFFF',
  onSecondaryContainer: '#0B3D2E',

  ghostBorder: 'rgba(15, 28, 51, 0.10)',
  glass: 'rgba(226, 234, 244, 0.70)',

  badgeSuccessTint: 'rgba(14, 159, 110, 0.16)',
  modalOverlay: 'rgba(11, 27, 51, 0.45)',
  tagBg: 'rgba(2, 15, 59, 0.55)',
  tagBgAccent: 'rgba(8, 146, 165, 0.22)',
  modalDangerText: '#B3261E',
};

/**
 * Devuelve la paleta completa para el esquema solicitado.
 */
export function getPalette(scheme: 'light' | 'dark'): Palette {
  return scheme === 'dark'
    ? { colors: colorsDark, ownerColors: ownerColorsDark }
    : { colors: colorsLight, ownerColors: ownerColorsLight };
}

// ===== Compatibilidad =====
// Exports históricos que apuntan a las variantes oscuras, para que los
// consumidores aún no migrados sigan compilando y produciendo oscuro.
export const colors = colorsDark;
export const ownerColors = ownerColorsDark;
