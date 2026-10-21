import { getPalette } from '../colors';
import { createAuthStyles } from './auth';
import { createOnboardingStyles } from './onboarding';
import { createCoreStyles } from './core';
import { createHomeStyles } from './home';
import { createPlaceDetailStyles } from './placeDetail';
import { createTripsStyles } from './trips';
import { createSupportStyles } from './support';
import { createPremiumStyles } from './premium';
import { createOwnerStyles } from './owner';
import { createPreferencesStyles } from './preferences';
import { createOnboardingRolStyles } from './onboardingRol';

// ===== Factories =====
export { createAuthStyles, type AuthStyles } from './auth';
export { createOnboardingStyles, type OnboardingStyles } from './onboarding';
export { createCoreStyles, type CoreStyles } from './core';
export { createHomeStyles, type HomeStyles } from './home';
export { createPlaceDetailStyles, type PlaceDetailStyles } from './placeDetail';
export { createTripsStyles, type TripsStyles } from './trips';
export { createSupportStyles, type SupportStyles } from './support';
export { createPremiumStyles, type PremiumStyles } from './premium';
export { createOwnerStyles, type OwnerStyles } from './owner';
export { createPreferencesStyles, type PreferencesStyles } from './preferences';
export { createOnboardingRolStyles, type OnboardingRolStyles } from './onboardingRol';

// ===== Compatibilidad temporal (oscuro precompilado) =====
// Mantiene los nombres históricos para los consumidores aún no migrados.
// Se retiran en FEAT-003 cuando ya nada los use.
const darkPalette = getPalette('dark');
export const authStyles = createAuthStyles(darkPalette);
export const onboardingStyles = createOnboardingStyles(darkPalette);
export const coreStyles = createCoreStyles(darkPalette);
export const homeStyles = createHomeStyles(darkPalette);
export const placeDetailStyles = createPlaceDetailStyles(darkPalette);
export const tripsStyles = createTripsStyles(darkPalette);
export const supportStyles = createSupportStyles(darkPalette);
export const premiumStyles = createPremiumStyles(darkPalette);
export const ownerStyles = createOwnerStyles(darkPalette);
export const preferencesStyles = createPreferencesStyles(darkPalette);
export const onboardingRolStyles = createOnboardingRolStyles(darkPalette);
