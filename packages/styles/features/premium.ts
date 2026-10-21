import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';
import { typography } from '../tokens/typography';
import { spacing } from '../tokens/spacing';
import { borderRadius } from '../tokens/borderRadius';

/**
 * Estilos específicos para la pantalla de Stay Premium (Paywall)
 */
export const createPremiumStyles = (p: Palette) =>
  StyleSheet.create({
  // Container principal
  container: {
    flex: 1,
    backgroundColor: p.colors.background,
  },

  // Scroll content
  scrollContent: {
    paddingBottom: 40,
  },

  // Header (close + restore)
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },

  headerButton: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerRestoreText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: p.colors.primary,
  },

  // Hero image
  heroImage: {
    width: '100%',
    height: 200,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },

  // Content
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
  },

  // Premium badge
  premiumBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: p.colors.secondary,
    marginBottom: spacing.lg,
  },

  premiumBadgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.secondary,
    letterSpacing: 1,
  },

  // Title
  title: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
    marginBottom: spacing.xxl,
  },

  // Feature items
  featuresList: {
    gap: spacing.xl,
    marginBottom: spacing.xxxl,
  },

  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },

  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: p.colors.surfaceOpacity,
    justifyContent: 'center',
    alignItems: 'center',
  },

  featureContent: {
    flex: 1,
  },

  featureTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.text.primary,
    marginBottom: spacing.xs,
  },

  featureDescription: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.tertiary,
    lineHeight: 20,
  },

  // Pricing section
  pricingSection: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.lg,
  },

  pricingSectionTitle: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.primary,
    letterSpacing: 1,
    marginBottom: spacing.lg,
  },

  // Pricing card
  pricingCard: {
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: p.colors.border,
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },

  pricingCardActive: {
    borderColor: p.colors.primary,
    borderWidth: 2,
  },

  pricingCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },

  pricingCardTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
  },

  pricingCardBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    backgroundColor: p.colors.tertiary,
  },

  pricingCardBadgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.secondary,
  },

  pricingCardPrice: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: spacing.md,
  },

  pricingCardAmount: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
  },

  pricingCardPeriod: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.tertiary,
    marginLeft: spacing.xs,
  },

  // Pricing benefits list
  pricingBenefits: {
    gap: spacing.sm,
  },

  pricingBenefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  pricingBenefitText: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.tertiary,
  },

  // CTA section
  ctaContainer: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xxl,
  },

  // Legal text
  legalText: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xl,
  },

  legalLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xl,
    marginTop: spacing.md,
  },

  legalLink: {
    fontSize: typography.fontSize.xs,
    color: p.colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
});

export type PremiumStyles = ReturnType<typeof createPremiumStyles>;
