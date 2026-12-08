import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';

/**
 * Pantalla de selección de preferencias (onboarding de usuario nuevo).
 * Tema "Celestial Navigator": fondo midnight, superficies tonales, acento neón.
 * Sin iconos en las tarjetas: prioriza nombre, espaciado y estados.
 */
export const createPreferencesStyles = (p: Palette) =>
  StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: p.ownerColors.surface,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
    gap: 16,
  },

  // ---------- Header / top bar ----------
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brand: {
    color: p.ownerColors.onSurface,
    fontSize: 18,
    fontWeight: '800',
  },
  brandMuted: {
    color: p.ownerColors.secondary,
    fontSize: 13,
    fontWeight: '500',
  },
  skip: {
    color: p.ownerColors.onSurface,
    fontSize: 15,
    fontWeight: '600',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: p.ownerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ---------- Progreso ----------
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 9999,
    backgroundColor: p.ownerColors.surfaceContainer,
  },
  stepDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: p.ownerColors.secondary,
  },
  stepText: {
    color: p.ownerColors.secondary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  stepMeta: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '500',
  },
  segments: {
    flexDirection: 'row',
    gap: 6,
  },
  segment: {
    width: 24,
    height: 5,
    borderRadius: 3,
    backgroundColor: p.ownerColors.surfaceContainerHighest,
  },
  segmentActive: {
    backgroundColor: p.ownerColors.secondary,
  },
  segmentCurrent: {
    backgroundColor: p.ownerColors.primary,
  },

  // ---------- Título ----------
  title: {
    color: p.ownerColors.onSurface,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: p.ownerColors.secondary,
    fontSize: 15,
    lineHeight: 21,
  },

  // ---------- Buscador ----------
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: p.ownerColors.surfaceBright,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    color: p.ownerColors.onSurface,
    fontSize: 15,
    padding: 0,
  },

  // ---------- Contador ----------
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  counterDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: p.ownerColors.primary,
  },
  counterText: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 14,
  },
  counterValue: {
    color: p.ownerColors.onSurface,
    fontWeight: '700',
  },
  progressTrack: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: p.ownerColors.surfaceContainer,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: p.ownerColors.secondary,
  },
  limitNote: {
    color: p.ownerColors.warning,
    fontSize: 13,
  },

  // ---------- Grid de tarjetas ----------
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  cardBase: {
    flexGrow: 1,
    flexBasis: '46%',
    minHeight: 60,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 16,
    backgroundColor: p.ownerColors.surfaceContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardSelected: {
    backgroundColor: 'rgba(10, 215, 234, 0.16)',
  },
  cardDisabled: {
    opacity: 0.4,
  },
  cardText: {
    flex: 1,
    color: p.ownerColors.onSurface,
    fontSize: 15,
    fontWeight: '600',
  },
  cardTextSelected: {
    color: p.ownerColors.onSurface,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: p.ownerColors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ---------- Explorar más ----------
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: p.ownerColors.surfaceContainerLow,
  },
  exploreText: {
    color: p.ownerColors.secondary,
    fontSize: 14,
    fontWeight: '700',
  },

  // ---------- Footer ----------
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 10,
    backgroundColor: p.ownerColors.surface,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: p.ownerColors.primaryContainer,
    borderRadius: 9999,
    paddingVertical: 17,
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: p.ownerColors.onPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  resetText: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '600',
  },

  // ---------- Estados (loading / error) ----------
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 16,
    backgroundColor: p.ownerColors.surface,
  },
  stateTitle: {
    color: p.ownerColors.onSurface,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  stateText: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: p.ownerColors.surfaceContainer,
    borderRadius: 9999,
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  retryText: {
    color: p.ownerColors.secondary,
    fontSize: 15,
    fontWeight: '700',
  },
  errorBanner: {
    backgroundColor: 'rgba(229, 57, 53, 0.14)',
    borderRadius: 12,
    padding: 12,
  },
  errorBannerText: {
    color: p.ownerColors.dangerSoft,
    fontSize: 13,
    textAlign: 'center',
  },
});

export type PreferencesStyles = ReturnType<typeof createPreferencesStyles>;
