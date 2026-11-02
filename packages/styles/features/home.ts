import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';
import { typography } from '../tokens/typography';
import { spacing } from '../tokens/spacing';
import { borderRadius } from '../tokens/borderRadius';

/**
 * Estilos específicos para la pantalla principal (Home/Explorar)
 */
export const createHomeStyles = (p: Palette) =>
  StyleSheet.create({
  // Container principal con scroll
  container: {
    flex: 1,
    backgroundColor: p.colors.background,
  },

  // Contenido scrolleable con padding
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 100,
  },

  // Header con logo y avatar
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  headerLogo: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
  },

  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    backgroundColor: p.colors.tertiary,
  },

  // Greeting / Welcome text
  greeting: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
    marginTop: spacing.lg,
  },

  // Section headers
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
  },

  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
  },

  sectionLink: {
    fontSize: typography.fontSize.sm,
    color: p.colors.primary,
    fontWeight: typography.fontWeight.medium,
  },

  sectionLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },

  // Category chips
  categoriesRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },

  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: p.colors.border,
  },

  categoryChipActive: {
    backgroundColor: p.colors.primary,
    borderColor: p.colors.primary,
  },

  categoryChipText: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.primary,
    fontWeight: typography.fontWeight.medium,
  },

  // Event cards
  eventsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },

  eventCard: {
    width: 200,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },

  eventCardImage: {
    width: '100%',
    height: 130,
    borderRadius: borderRadius.lg,
  },

  eventCardBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: p.colors.secondary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },

  eventCardBadgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.text.secondary,
  },

  eventCardTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.text.primary,
    marginTop: spacing.sm,
  },

  eventCardLocation: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
    marginTop: spacing.xs,
  },

  eventCardLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },

  // Promo card
  promoCard: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginTop: spacing.md,
    height: 140,
    justifyContent: 'center',
  },

  promoCardImage: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius.xl,
  },

  promoCardOverlay: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },

  promoCardBadge: {
    backgroundColor: p.colors.tertiary,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },

  promoCardBadgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.secondary,
  },

  promoCardDiscount: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
  },

  promoCardDescription: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.tertiary,
    marginTop: spacing.xs,
  },

  // Experience cards
  experiencesRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },

  experienceCard: {
    flex: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },

  experienceCardImage: {
    width: '100%',
    height: 150,
    borderRadius: borderRadius.lg,
  },

  experienceCardTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.text.primary,
    marginTop: spacing.sm,
  },

  experienceCardSubtitle: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
    marginTop: spacing.xs,
  },

  // Buscador (migrado desde el StyleSheet local de la pantalla a la factory
  // para que responda al modo claro/oscuro — antes usaba literales estáticos).
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: p.colors.surfaceTint,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    minHeight: 48,
  },

  searchInput: {
    flex: 1,
    color: p.colors.text.primary,
    fontSize: typography.fontSize.md,
    paddingVertical: spacing.sm,
  },

  // Fila de reintento (estado de error de una sección).
  retry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 44,
  },

  // Grilla de alojamientos destacados (2 columnas).
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },

  gridItem: {
    flexBasis: '47%',
    flexGrow: 1,
  },
  });

export type HomeStyles = ReturnType<typeof createHomeStyles>;
