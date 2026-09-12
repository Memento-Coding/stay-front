import { StyleSheet } from 'react-native';
import { colors } from '../colors';
import { typography } from '../tokens/typography';
import { spacing } from '../tokens/spacing';
import { borderRadius } from '../tokens/borderRadius';

/**
 * Estilos específicos para la pantalla de Buzón de Soporte
 */
export const supportStyles = StyleSheet.create({
  // Container principal
  container: {
    flex: 1,
    backgroundColor: colors.background,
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
    color: colors.text.primary,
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
    backgroundColor: colors.surfaceOpacity,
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
    backgroundColor: colors.primary,
  },

  segmentedButtonText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.tertiary,
  },

  segmentedButtonTextActive: {
    color: colors.text.primary,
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
    borderBottomColor: colors.border,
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
    color: colors.text.primary,
  },

  ticketBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },

  ticketBadgeHigh: {
    backgroundColor: colors.error,
  },

  ticketBadgeMedium: {
    backgroundColor: colors.secondary,
  },

  ticketBadgeLow: {
    backgroundColor: colors.tertiary,
  },

  ticketBadgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },

  ticketBadgeTextDark: {
    color: colors.text.secondary,
  },

  ticketTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },

  ticketExcerpt: {
    fontSize: typography.fontSize.xs,
    color: colors.text.tertiary,
    lineHeight: 18,
  },

  ticketTime: {
    fontSize: typography.fontSize.xs,
    color: colors.text.tertiary,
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
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
