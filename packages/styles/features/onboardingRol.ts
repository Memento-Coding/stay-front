import { StyleSheet } from 'react-native';
import { ownerColors as c } from '../colors';

/**
 * Onboarding de ROL post-login (selección de cuenta + verificación de
 * propietario). Tema "Celestial Navigator": fondo midnight, superficies
 * tonales (sin bordes de 1px) y acento neón. Sin gradientes: el "glow" del
 * mock se emula con colores sólidos, igual que las pantallas de propietario.
 */
export const onboardingRolStyles = StyleSheet.create({
  // ---------- Shell ----------
  screen: {
    flex: 1,
    backgroundColor: c.surface,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
    gap: 16,
  },

  // ---------- Header ----------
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
    color: c.onSurface,
    fontSize: 18,
    fontWeight: '800',
  },
  brandMuted: {
    color: c.secondary,
    fontSize: 13,
    fontWeight: '500',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: c.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ---------- Stepper / progreso ----------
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
    backgroundColor: c.surfaceContainer,
  },
  stepDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: c.secondary,
  },
  stepText: {
    color: c.secondary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  stepMeta: {
    color: c.onSurfaceVariant,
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
    backgroundColor: c.surfaceContainerHighest,
  },
  segmentActive: {
    backgroundColor: c.secondary,
  },
  segmentCurrent: {
    backgroundColor: c.primary,
  },

  // ---------- Títulos ----------
  title: {
    color: c.onSurface,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
    lineHeight: 34,
  },
  subtitle: {
    color: c.secondary,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '500',
  },

  // ---------- Helper pill ----------
  helperPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 9999,
    backgroundColor: c.surfaceContainerLow,
  },
  helperPillText: {
    color: c.onSurfaceVariant,
    fontSize: 11,
    fontWeight: '500',
  },

  // ---------- Role cards (pantalla 1) ----------
  roleCard: {
    width: '100%',
    padding: 16,
    borderRadius: 20,
    backgroundColor: c.surfaceContainer,
    gap: 10,
  },
  roleCardSelected: {
    backgroundColor: c.surfaceContainerHighest,
  },
  roleCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  roleCardLead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  roleIconBadge: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: c.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleTitle: {
    color: c.onSurface,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 20,
  },
  roleKicker: {
    color: c.secondary,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 2,
  },
  roleKickerAlt: {
    color: c.primary,
  },
  roleDescription: {
    color: c.onSurfaceVariant,
    fontSize: 13.5,
    lineHeight: 18,
  },
  roleTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingTop: 2,
  },
  roleTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: c.surfaceContainerLow,
  },
  roleTagText: {
    color: c.onSurfaceVariant,
    fontSize: 11,
    fontWeight: '500',
  },

  // ---------- Radio indicator ----------
  radioIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: c.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioIndicatorSelected: {
    backgroundColor: c.primaryContainer,
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'transparent',
  },
  radioDotSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: c.onPrimary,
  },

  // ---------- Footnote callout ----------
  footnote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    backgroundColor: c.surfaceContainerLow,
  },
  footnoteText: {
    flex: 1,
    color: c.onSurfaceVariant,
    fontSize: 12,
    lineHeight: 17,
  },

  // ---------- Document cards (pantalla 2) ----------
  documentCard: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: c.surfaceContainer,
    gap: 12,
    overflow: 'hidden',
  },
  docHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  docHeaderLead: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    flex: 1,
  },
  docIconBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: c.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docTitle: {
    color: c.onSurface,
    fontSize: 16,
    fontWeight: '700',
  },
  docSubtitle: {
    color: c.onSurfaceVariant,
    fontSize: 12,
    lineHeight: 15,
  },
  docHelperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 2,
  },
  docHelperText: {
    flex: 1,
    color: c.onSurfaceVariant,
    fontSize: 12,
    lineHeight: 16,
  },

  // ---------- Dropzone ----------
  dropzone: {
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: c.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  dropzoneIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: c.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropzoneTitle: {
    color: c.onSurface,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  dropzoneHint: {
    color: c.onSurfaceVariant,
    fontSize: 11,
    textAlign: 'center',
  },

  // ---------- Preview (estado cargado) ----------
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: c.surfaceContainerLow,
  },
  previewLead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  previewThumb: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: c.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewName: {
    color: c.onSurface,
    fontSize: 12,
    fontWeight: '600',
  },
  previewMeta: {
    color: c.onSurfaceVariant,
    fontSize: 11,
    marginTop: 2,
  },
  previewAction: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  previewActionText: {
    color: c.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  previewActionDanger: {
    color: c.dangerSoft,
  },
  uploadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: c.surfaceContainerLow,
  },
  uploadingText: {
    color: c.onSurfaceVariant,
    fontSize: 13,
    fontWeight: '600',
  },

  // ---------- Badges de estado ----------
  badgePendiente: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 9999,
    backgroundColor: c.surfaceContainerHighest,
  },
  badgePendienteText: {
    color: c.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '600',
  },
  badgeCargado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 9999,
    backgroundColor: 'rgba(0, 165, 116, 0.3)',
  },
  badgeCargadoText: {
    color: c.secondary,
    fontSize: 12,
    fontWeight: '600',
  },

  // ---------- Badge pill (encabezado pantalla 2) ----------
  badgePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 9999,
    backgroundColor: c.surfaceContainer,
  },
  badgePillText: {
    color: c.secondary,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  // ---------- Security banner ----------
  securityBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: c.surfaceContainerLow,
  },
  securityIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: c.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  securityText: {
    flex: 1,
    color: c.onSurfaceVariant,
    fontSize: 12,
    lineHeight: 16,
  },

  // ---------- Footer ----------
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 10,
    backgroundColor: c.surface,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: c.primaryContainer,
    borderRadius: 9999,
    paddingVertical: 17,
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: c.onPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  tertiaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  tertiaryActionText: {
    color: c.onSurfaceVariant,
    fontSize: 13,
    fontWeight: '600',
  },

  // ---------- Error banner ----------
  errorBanner: {
    backgroundColor: 'rgba(229, 57, 53, 0.14)',
    borderRadius: 12,
    padding: 12,
  },
  errorBannerText: {
    color: c.dangerSoft,
    fontSize: 13,
    textAlign: 'center',
  },
  fieldError: {
    color: c.dangerSoft,
    fontSize: 12,
    marginTop: 2,
  },
  fieldErrorBox: {
    gap: 8,
  },

  // ---------- Helpers de layout ----------
  flex1: {
    flex: 1,
  },
  previewActions: {
    flexDirection: 'row',
    gap: 4,
  },

  // ---------- Estados (loader de hidratación) ----------
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 16,
    backgroundColor: c.surface,
  },
  stateText: {
    color: c.onSurfaceVariant,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
