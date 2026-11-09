import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';
import { typography } from '../tokens/typography';
import { spacing } from '../tokens/spacing';
import { borderRadius } from '../tokens/borderRadius';

/**
 * Estilos específicos para las pantallas de autenticación (login/register/recovery)
 */
export const createAuthStyles = (p: Palette) =>
  StyleSheet.create({
  // Container principal de las vistas de auth
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    backgroundColor: p.colors.background,
  },

  // Container scrollable para vistas más largas
  scrollContainer: {
    flex: 1,
    backgroundColor: p.colors.background,
  },

  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },

  // Header con botón atrás
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.md,
    marginBottom: spacing.xxl,
  },

  backButton: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: p.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
    marginRight: 36,
  },

  // Títulos
  title: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },

  subtitle: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.tertiary,
    textAlign: 'center',
    marginBottom: spacing.xxxl,
    lineHeight: 20,
  },

  // Auth Input
  inputContainer: {
    marginBottom: spacing.lg,
  },

  inputLabel: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.primary,
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: p.colors.border,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    height: 52,
    backgroundColor: p.colors.background,
  },

  inputWrapperFocused: {
    borderColor: p.colors.primary,
  },

  inputField: {
    flex: 1,
    fontSize: typography.fontSize.md,
    color: p.colors.text.primary,
  },

  inputIcon: {
    marginLeft: spacing.sm,
  },

  inputHelper: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
    marginTop: spacing.sm,
  },

  // Forget password link
  forgotLink: {
    alignSelf: 'flex-end',
    marginBottom: spacing.xxl,
  },

  forgotLinkText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: p.colors.tertiary,
  },

  // Primary button container
  buttonContainer: {
    marginTop: spacing.lg,
    marginBottom: spacing.xxl,
  },

  // Bottom link text (Don't have account? Sign up)
  bottomLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },

  bottomLinkText: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.tertiary,
  },

  bottomLinkAction: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.tertiary,
  },

  // Or connect divider
  dividerText: {
    fontSize: typography.fontSize.sm,
    color: p.colors.text.tertiary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },

  // Social login row
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xl,
  },

  socialButton: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Forgot password screen - lock icon
  lockIconContainer: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.xl,
    backgroundColor: p.colors.surfaceOpacity,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: spacing.xxl,
  },

  // OTP Input
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xxl,
  },

  otpBox: {
    width: 48,
    height: 56,
    borderWidth: 1,
    borderColor: p.colors.border,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: p.colors.background,
  },

  otpBoxFocused: {
    borderColor: p.colors.primary,
  },

  otpBoxFilled: {
    borderColor: p.colors.secondary,
  },

  otpText: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: p.colors.text.primary,
  },

  // Resend timer
  resendContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },

  resendText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semiBold,
    color: p.colors.secondary,
    marginBottom: spacing.sm,
  },

  resendHint: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
    textAlign: 'center',
    lineHeight: 18,
  },

  // Password strength meter
  strengthContainer: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },

  strengthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },

  strengthLabel: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
    fontWeight: typography.fontWeight.medium,
  },

  strengthValue: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },

  strengthBarContainer: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },

  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: borderRadius.full,
    backgroundColor: p.colors.border,
  },

  strengthBarActive: {
    backgroundColor: p.colors.tertiary,
  },

  strengthBarWeak: {
    backgroundColor: p.colors.error,
  },

  strengthBarMedium: {
    backgroundColor: p.colors.secondary,
  },

  strengthBarStrong: {
    backgroundColor: p.colors.tertiary,
  },

  // Validation checks
  validationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },

  validationText: {
    fontSize: typography.fontSize.xs,
    color: p.colors.text.tertiary,
  },

  validationTextValid: {
    color: p.colors.tertiary,
  },

  // Botón de login específico
  btnLogin: {
    backgroundColor: p.colors.secondary,
  },

  // Center content for forgot password
  centerContent: {
    alignItems: 'center',
  },

  // Back to login link
  backToLogin: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },

  backToLoginText: {
    fontSize: typography.fontSize.sm,
    color: p.colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
});

export type AuthStyles = ReturnType<typeof createAuthStyles>;
