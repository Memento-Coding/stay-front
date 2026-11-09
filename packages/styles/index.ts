/**
 * @stay/styles - Sistema de diseño centralizado
 * 
 * Exportaciones principales:
 * - tokens: Design tokens (spacing, typography, colors, etc.)
 * - common: Estilos comunes reutilizables (buttons, text, containers, images)
 * - features: Estilos específicos por feature (auth, onboarding, core)
 * - colors: Paleta de colores
 * 
 * @example
 * // Importación modular
 * import { containerStyles, textStyles, buttonStyles } from '@stay/styles';
 * import { spacing, typography, colors } from '@stay/styles/tokens';
 * 
 * @example
 * // Importación por feature específico
 * import { authStyles, onboardingStyles, coreStyles } from '@stay/styles';
 */

// ===== DESIGN TOKENS =====
export * from './tokens';

// ===== COMMON STYLES =====
export * from './common';

// ===== FEATURE STYLES =====
export * from './features';

// ===== COLORS =====
export {
  colors,
  ownerColors,
  getPalette,
  type Palette,
  type AppColors,
  type OwnerColors,
} from './colors';

