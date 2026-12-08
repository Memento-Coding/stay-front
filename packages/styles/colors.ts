/**
 * Paletas de color duales (clara / oscura) para @stay/styles.
 *
 * Cada variante de una paleta expone EXACTAMENTE el mismo set de claves; el
 * tipo (`AppColors` / `OwnerColors`) lo garantiza: si una variante omite una
 * clave presente en la otra, el type-check falla (AC-12).
 *
 * ── Rediseño de marca: "Costa & Selva" ───────────────────────────────────
 * App de turismo/experiencias en Tuluá (Valle del Cauca). Se abandona la
 * dirección previa "Celestial Navigator" (midnight + neón cian/verde, que
 * leía como fintech) por una identidad cálida y natural, propia del subject:
 *
 *   - Primario:   verde selva (#1F6E54 claro / #4FC7A1 oscuro) — naturaleza,
 *                 confianza, el verde del Valle.
 *   - Secundario: coral tropical (#C2452F claro / #F47B62 oscuro) — acento
 *                 cálido de energía/acción,
 *                 un solo acento fuerte por vista (baseline-ui).
 *   - Terciario:  dorado (#C68A1E claro / #E6B24D oscuro) — calificaciones y
 *                 destacados. Solo como relleno o ícono: como texto sobre el
 *                 fondo claro no llega a AA, así que los enlaces usan el primario.
 *   - Fondo claro: blanco cálido #FBFAF7 (NO crema cliché #F4F1EA).
 *   - Fondo oscuro: verde-carbón #0E1A17 (NO negro puro), superficies tonales.
 *
 * Contraste objetivo: WCAG AA en los pares texto/fondo clave.
 *
 * Nota: las mismas claves existen en ambas variantes (el tipo lo obliga); el
 * rediseño sólo cambia VALORES, nunca nombres de token. Los exports de
 * compatibilidad `colors`/`ownerColors` siguen apuntando a las variantes
 * oscuras.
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
  badgeWarnTint: string;
  dangerTint: string;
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

/**
 * Variante OSCURA "Costa & Selva": fondo verde-carbón profundo con superficies
 * tonales y acentos cálidos (verde selva claro + coral). Texto claro sobre
 * fondo oscuro (contraste AA).
 */
const colorsDark: AppColors = {
  primary: '#4FC7A1',
  secondary: '#F47B62',
  tertiary: '#E6B24D',
  background: '#0E1A17',
  surface: '#16241F',
  surfaceOpacity: '#16241FCC',
  error: '#F2555A',
  button: '#4FC7A1',
  border: '#2A3A34',
  text: {
    primary: '#F3F7F4',
    secondary: '#06231A',
    tertiary: '#9AB0A6',
  },
  // Tintes derivados de la nueva paleta (sobre fondo oscuro).
  surfaceTint: 'rgba(255,255,255,0.05)',
  surfaceTintStrong: 'rgba(255,255,255,0.08)',
  surfaceTintActive: 'rgba(79,199,161,0.18)',
  borderTint: 'rgba(255,255,255,0.12)',
  overlayTint: 'rgba(6,14,12,0.55)',
  warning: '#E6B24D',
  dangerAccent: '#F2555A',
  dangerSoft: '#F59497',
  cardTint: 'rgba(255,255,255,0.04)',
  cardBorder: 'rgba(255,255,255,0.08)',
  menuTint: 'rgba(255,255,255,0.03)',
  menuBorder: 'rgba(255,255,255,0.06)',
  iconBoxTint: 'rgba(79,199,161,0.12)',
  avatarTint: 'rgba(79,199,161,0.16)',
  avatarBorder: 'rgba(79,199,161,0.4)',
  roleTint: 'rgba(230,178,77,0.14)',
  dangerTint: 'rgba(242,85,90,0.12)',
  dangerBorder: 'rgba(242,85,90,0.38)',
};

/**
 * Variante CLARA "Costa & Selva": blanco cálido de fondo, verde selva oscuro
 * como primario para contraste AA sobre claro, coral y dorado como acentos.
 * Texto verde-carbón sobre fondo claro.
 */
const colorsLight: AppColors = {
  primary: '#1F6E54',
  // Coral oscurecido: 4.8:1 sobre el fondo (antes 4.4, no pasaba AA).
  secondary: '#C2452F',
  tertiary: '#C68A1E',
  background: '#FBFAF7',
  surface: '#FFFFFF',
  surfaceOpacity: '#FFFFFFCC',
  error: '#C62828',
  button: '#1F6E54',
  // Borde visible sobre el fondo cálido (1.46:1; antes 1.27, casi invisible).
  border: '#D6D1C5',
  text: {
    primary: '#14241E',
    secondary: '#FFFFFF',
    tertiary: '#5E6B64',
  },
  surfaceTint: 'rgba(20,36,30,0.04)',
  surfaceTintStrong: 'rgba(20,36,30,0.06)',
  surfaceTintActive: 'rgba(31,110,84,0.12)',
  borderTint: 'rgba(20,36,30,0.12)',
  overlayTint: 'rgba(20,36,30,0.08)',
  warning: '#B8791A',
  dangerAccent: '#C62828',
  dangerSoft: '#C62828',
  cardTint: 'rgba(20,36,30,0.04)',
  cardBorder: 'rgba(20,36,30,0.08)',
  menuTint: 'rgba(20,36,30,0.03)',
  menuBorder: 'rgba(20,36,30,0.06)',
  iconBoxTint: 'rgba(31,110,84,0.10)',
  avatarTint: 'rgba(31,110,84,0.12)',
  avatarBorder: 'rgba(31,110,84,0.4)',
  roleTint: 'rgba(198,138,30,0.14)',
  dangerTint: 'rgba(198,40,40,0.10)',
  dangerBorder: 'rgba(198,40,40,0.35)',
};

// ===== OWNER (tema "Costa & Selva") =====

/**
 * Paleta del tema owner OSCURO. Pila de superficies verde-carbón (de más
 * profundo a más elevado) con acentos de marca (verde selva + coral) como
 * balizas de acción.
 */
const ownerColorsDark: OwnerColors = {
  // Pila de superficies (de más profundo a más elevado).
  surface: '#0B1613',
  surfaceContainerLow: '#111F1A',
  surfaceContainer: '#16241F',
  surfaceBright: '#243730',
  surfaceContainerHighest: '#1E2E28',

  // Acentos de marca.
  primary: '#4FC7A1',
  // Fondo de los botones principales, con texto onPrimary (casi negro):
  // verde claro para 7.9:1 (con #1F6E54 quedaba en 2.7:1, ilegible).
  primaryContainer: '#4FC7A1',
  secondary: '#F47B62',
  secondaryContainer: '#8A3321',

  // Estados.
  success: '#4FC7A1',
  warning: '#E6B24D',
  danger: '#F2555A',
  dangerSoft: '#F59497',

  // Texto.
  onSurface: '#F3F7F4',
  onSurfaceVariant: '#A7BBB2',
  onPrimary: '#06231A',
  onSecondaryContainer: '#FFE7E0',

  // Bordes "fantasma" (apenas perceptibles).
  ghostBorder: 'rgba(167, 187, 178, 0.14)',
  glass: 'rgba(36, 55, 48, 0.6)',

  // Tintes derivados de la nueva paleta.
  badgeSuccessTint: 'rgba(79, 199, 161, 0.16)',
  badgeWarnTint: 'rgba(230, 178, 77, 0.18)',
  dangerTint: 'rgba(242, 85, 90, 0.16)',
  modalOverlay: 'rgba(6, 14, 12, 0.75)',
  tagBg: 'rgba(11, 22, 19, 0.7)',
  tagBgAccent: 'rgba(79, 199, 161, 0.2)',
  modalDangerText: '#7F1D1D',
};

/**
 * Variante CLARA del tema owner: pila de superficies de blanco cálido a tonal
 * verdoso suave, acentos oscurecidos para contraste AA y `onX` recalculados.
 */
const ownerColorsLight: OwnerColors = {
  surface: '#FBFAF7',
  surfaceContainerLow: '#FFFFFF',
  surfaceContainer: '#F2F0E9',
  surfaceBright: '#E8E4DA',
  surfaceContainerHighest: '#FFFFFF',

  primary: '#1F6E54',
  primaryContainer: '#1F6E54',
  // Mismo coral que la app (antes #E8664E: 3.1:1 como texto, no pasaba AA).
  secondary: '#C2452F',
  secondaryContainer: '#FBD9D0',

  success: '#1F6E54',
  warning: '#B8791A',
  danger: '#C62828',
  dangerSoft: '#F3B4B4',

  onSurface: '#14241E',
  onSurfaceVariant: '#4E5A53',
  onPrimary: '#FFFFFF',
  onSecondaryContainer: '#5A1D10',

  ghostBorder: 'rgba(20, 36, 30, 0.10)',
  glass: 'rgba(232, 228, 218, 0.70)',

  badgeSuccessTint: 'rgba(31, 110, 84, 0.16)',
  badgeWarnTint: 'rgba(184, 121, 26, 0.18)',
  dangerTint: 'rgba(198, 40, 40, 0.12)',
  modalOverlay: 'rgba(20, 36, 30, 0.45)',
  tagBg: 'rgba(20, 36, 30, 0.55)',
  tagBgAccent: 'rgba(31, 110, 84, 0.20)',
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
