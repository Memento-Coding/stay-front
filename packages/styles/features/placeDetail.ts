import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';
import { typography } from '../tokens/typography';
import { spacing } from '../tokens/spacing';
import { borderRadius } from '../tokens/borderRadius';

/**
 * Estilos específicos para la pantalla de detalle de lugar (Place Detail)
 */
export const createPlaceDetailStyles = (p: Palette) =>
  StyleSheet.create({
  // Estado centrado (carga/error) reutilizable en detalle de lugar y evento.
  centerState: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  stateMessage: {
    color: p.colors.text.tertiary,
    textAlign: 'center',
  },
  loadingContent: {
    padding: 20,
    gap: 14,
  },

  // Container principal
  container: {
    flex: 1,
    backgroundColor: p.colors.background,
  },

  // Scroll content
  scrollContent: {
    paddingBottom: 100,
  },

  // Hero image
  heroImage: {
    width: '100%',
    height: 280,
  },

  // Botones superpuestos sobre la hero image
  heroOverlay: {
    position: 'absolute',
    top: 50,
    left: spacing.xl,
    right: spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Aviso sobre fotos de banco de imágenes (no son del local)
  heroAviso: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },

  heroAvisoTexto: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },

  heroButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: p.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.85,
  },

  // Contenido principal debajo de la imagen
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },

  // Badges row (RESTAURANTE, $$$)
  badgesRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },

  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    backgroundColor: p.colors.secondary,
  },

  badgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.secondary,
  },

  badgeOutline: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: p.colors.text.tertiary,
  },

  badgeOutlineText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    color: p.colors.text.tertiary,
  },

  // Título del lugar
  placeTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
    marginBottom: spacing.sm,
  },

  // Rating y meta info
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },

  ratingText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.text.primary,
  },

  metaText: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.tertiary,
  },

  metaDot: {
    width: 4,
    height: 4,
    borderRadius: borderRadius.full,
    backgroundColor: p.colors.text.tertiary,
  },

  // Sección genérica
  section: {
    marginTop: spacing.xxl,
  },

  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
    marginBottom: spacing.md,
  },

  // Descripción
  descriptionText: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.tertiary,
    lineHeight: 22,
  },

  // Map preview card
  mapCard: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: p.colors.background,
    borderWidth: 1,
    borderColor: p.colors.border,
  },

  mapImage: {
    width: '100%',
    height: 150,
  },

  mapContent: {
    padding: spacing.md,
  },

  mapAddress: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.primary,
    marginBottom: spacing.xs,
  },

  mapCity: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
  },

  mapLink: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.primary,
    marginTop: spacing.sm,
  },

  // Info rows
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: p.colors.border,
  },

  infoRowIcon: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    backgroundColor: p.colors.surfaceOpacity,
    justifyContent: 'center',
    alignItems: 'center',
  },

  infoRowContent: {
    flex: 1,
  },

  infoRowLabel: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
    marginBottom: spacing.xs,
  },

  infoRowValue: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.primary,
    fontWeight: typography.fontWeight.medium,
  },

  // Similar places section
  similarRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },

  similarCard: {
    width: 150,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },

  similarCardImage: {
    width: '100%',
    height: 100,
    borderRadius: borderRadius.lg,
  },

  similarCardTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.text.primary,
    marginTop: spacing.sm,
  },

  // Sticky CTA button container
  ctaContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    backgroundColor: p.colors.background,
    borderTopWidth: 0.5,
    borderTopColor: p.colors.border,
  },

  ctaButton: {
    flex: 1,
  },

  // Tabs row (Opiniones, Guardar, Compartir)
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.xl,
    borderTopWidth: 0.5,
    borderTopColor: p.colors.border,
    borderBottomWidth: 0.5,
    borderBottomColor: p.colors.border,
  },

  tabItem: {
    alignItems: 'center',
    gap: spacing.xs,
  },

  tabItemText: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
    fontWeight: typography.fontWeight.medium,
  },
});

export type PlaceDetailStyles = ReturnType<typeof createPlaceDetailStyles>;
