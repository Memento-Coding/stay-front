import { View } from 'react-native';
import { Text } from '@stay/ui';
import { createAuthStyles, type AuthStyles, type Palette } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { Check } from 'lucide-react-native';
import { t } from '@stay/i18n';

type PasswordStrengthMeterProps = {
  password: string;
};

type StrengthLevel = 'weak' | 'medium' | 'strong' | 'very-strong';

function getStrength(password: string): { level: StrengthLevel; label: string; bars: number } {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { level: 'weak', label: t('fuerza.debil'), bars: 1 };
  if (score === 2) return { level: 'medium', label: t('fuerza.media'), bars: 2 };
  if (score === 3) return { level: 'strong', label: t('fuerza.fuerte'), bars: 3 };
  return { level: 'very-strong', label: t('fuerza.muyFuerte'), bars: 4 };
}

function getBarStyle(authStyles: AuthStyles, level: StrengthLevel) {
  switch (level) {
    case 'weak':
      return authStyles.strengthBarWeak;
    case 'medium':
      return authStyles.strengthBarMedium;
    case 'strong':
      return authStyles.strengthBarStrong;
    case 'very-strong':
      return authStyles.strengthBarStrong;
  }
}

function getStrengthColor(colors: Palette['colors'], level: StrengthLevel): string {
  switch (level) {
    case 'weak':
      return colors.error;
    case 'medium':
      return colors.secondary;
    case 'strong':
      return colors.tertiary;
    case 'very-strong':
      return colors.primary;
  }
}

export default function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const authStyles = useThemedStyles(createAuthStyles);
  const { palette } = useTheme();
  const { level, label, bars } = getStrength(password);
  const strengthColor = getStrengthColor(palette.colors, level);

  const hasMinLength = password.length >= 8;
  const hasSymbolOrNumber = /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password);

  return (
    <View style={authStyles.strengthContainer}>
      {/* Header */}
      <View style={authStyles.strengthHeader}>
        <Text style={authStyles.strengthLabel}>{t('fuerza.seguridad')}</Text>
        <Text style={[authStyles.strengthValue, { color: strengthColor }]}>{label}</Text>
      </View>

      {/* Bars */}
      <View style={authStyles.strengthBarContainer}>
        {Array.from({ length: 4 }).map((_, index) => (
          <View
            key={index}
            style={[
              authStyles.strengthBar,
              index < bars && getBarStyle(authStyles, level),
            ]}
          />
        ))}
      </View>

      {/* Validation checks */}
      <View style={authStyles.validationRow}>
        <Check size={14} color={hasMinLength ? palette.colors.primary : palette.colors.text.tertiary} />
        <Text
          style={[
            authStyles.validationText,
            hasMinLength && authStyles.validationTextValid,
          ]}
        >
          8+ caracteres
        </Text>
      </View>
      <View style={authStyles.validationRow}>
        <Check size={14} color={hasSymbolOrNumber ? palette.colors.primary : palette.colors.text.tertiary} />
        <Text
          style={[
            authStyles.validationText,
            hasSymbolOrNumber && authStyles.validationTextValid,
          ]}
        >
          Símbolo & número
        </Text>
      </View>
    </View>
  );
}
