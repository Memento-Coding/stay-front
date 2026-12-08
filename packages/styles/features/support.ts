import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';
import { typography } from '../tokens/typography';
import { spacing } from '../tokens/spacing';
import { borderRadius } from '../tokens/borderRadius';

/**
 * Estilos específicos para la pantalla de Buzón de Soporte
 */
export const createSupportStyles = (p: Palette) =>
  StyleSheet.create({
  // Container principal
  container: {
    flex: 1,
    backgroundColor: p.colors.background,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },

  headerTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
  },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },

  // Search container
  searchContainer: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },

  // Segmented control
  segmentedContainer: {
    flexDirection: 'row',
    marginHorizontal: spacing.xl,
    marginBottom: spacing.xl,
    backgroundColor: p.colors.surfaceOpacity,
    borderRadius: borderRadius.lg,
    padding: spacing.xs,
  },

  segmentedButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: borderRadius.md,
  },

  segmentedButtonActive: {
    backgroundColor: p.colors.primary,
  },

  segmentedButtonText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: p.colors.text.tertiary,
  },

  segmentedButtonTextActive: {
    color: p.colors.text.primary,
    fontWeight: typography.fontWeight.bold,
  },

  // Ticket list
  ticketList: {
    paddingHorizontal: spacing.xl,
  },

  // Ticket row
  ticketRow: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    borderBottomWidth: 0.5,
    borderBottomColor: p.colors.border,
  },

  ticketAvatar: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
  },

  ticketContent: {
    flex: 1,
  },

  ticketHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },

  ticketName: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
  },

  ticketBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },

  ticketBadgeHigh: {
    backgroundColor: p.colors.error,
  },

  ticketBadgeMedium: {
    backgroundColor: p.colors.secondary,
  },

  ticketBadgeLow: {
    backgroundColor: p.colors.tertiary,
  },

  ticketBadgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
  },

  ticketBadgeTextDark: {
    color: p.colors.text.secondary,
  },

  ticketTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.text.primary,
    marginBottom: spacing.xs,
  },

  ticketExcerpt: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
    lineHeight: 18,
  },

  ticketTime: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
    marginTop: spacing.sm,
  },

  // FAB
  fab: {
    position: 'absolute',
    bottom: 24,
    right: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    backgroundColor: p.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: p.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});

export type SupportStyles = ReturnType<typeof createSupportStyles>;
