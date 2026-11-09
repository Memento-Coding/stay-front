import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';
import { typography } from '../tokens/typography';
import { spacing } from '../tokens/spacing';
import { borderRadius } from '../tokens/borderRadius';

/**
 * Estilos específicos para la pantalla de Planea tu Viaje (Trips)
 */
export const createTripsStyles = (p: Palette) =>
  StyleSheet.create({
  // Container principal
  container: {
    flex: 1,
    backgroundColor: p.colors.background,
  },

  // Scroll content
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 120,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  headerTitle: {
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

  // Sub-nav tabs
  subNavContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xl,
    gap: spacing.lg,
  },

  subNavTab: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
  },

  subNavTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: p.colors.primary,
  },

  subNavTabText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: p.colors.text.tertiary,
  },

  subNavTabTextActive: {
    color: p.colors.primary,
    fontWeight: typography.fontWeight.bold,
  },

  // Section headers (month labels)
  sectionHeader: {
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },

  sectionHeaderText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.text.tertiary,
    letterSpacing: 1,
  },

  // Trip card
  tripCard: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginBottom: spacing.xl,
  },

  tripCardImage: {
    width: '100%',
    height: 180,
  },

  tripCardContent: {
    padding: spacing.lg,
    backgroundColor: p.colors.background,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: p.colors.border,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },

  tripCardTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
    marginBottom: spacing.sm,
  },

  tripCardInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },

  tripCardInfoText: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.tertiary,
  },

  // Footer row: avatares + botón
  tripCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
  },

  // Overlapping avatars
  avatarsRow: {
    flexDirection: 'row',
  },

  avatarCircle: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.full,
    borderWidth: 2,
    borderColor: p.colors.background,
    marginLeft: -8,
  },

  avatarFirst: {
    marginLeft: 0,
  },

  tripCardButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: p.colors.primary,
  },

  tripCardButtonText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.primary,
  },

  // FAB button
  fabContainer: {
    position: 'absolute',
    bottom: 24,
    left: spacing.xl,
    right: spacing.xl,
  },
});

export type TripsStyles = ReturnType<typeof createTripsStyles>;
