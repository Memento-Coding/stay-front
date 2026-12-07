import { View, Pressable, ScrollView } from 'react-native';
import { Text, Button, AuthInput } from '@stay/ui';
import { createAuthStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { confirmarNuevaContrasena, PasswordResetError } from '@stay/auth';
import { ChevronLeft } from 'lucide-react-native';
import PasswordStrengthMeter from '../../components/auth/PasswordStrengthMeter';
import { t } from '@stay/i18n';

export default function ResetPasswordScreen() {
  const router = useRouter();
  const authStyles = useThemedStyles(createAuthStyles);
  const { palette } = useTheme();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { correo, codigo } = useLocalSearchParams<{ correo?: string; codigo?: string }>();
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const noCoinciden = confirmPassword.length > 0 && password !== confirmPassword;

  const handleActualizar = async () => {
    if (!password || password !== confirmPassword || guardando) return;
    if (!correo || !codigo) {
      setError(t('auth.faltaCodigo'));
      return;
    }
    setError(null);
    setGuardando(true);
    try {
      await confirmarNuevaContrasena(correo, codigo, password);
      router.replace({ pathname: '/auth/login', params: { recuperado: '1', correo } } as never);
    } catch (err) {
      setError(
        err instanceof PasswordResetError
          ? err.message
          : t('auth.errActualizar'),
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    <SafeAreaView style={authStyles.scrollContainer}>
      <ScrollView
        contentContainerStyle={authStyles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={authStyles.header}>
          <Pressable style={authStyles.backButton} onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t('comun.volver')}>
            <ChevronLeft size={20} color={palette.colors.text.primary} />
          </Pressable>
          <Text style={authStyles.headerTitle}>{t('auth.nuevaContrasena')}</Text>
        </View>

        {/* Title */}
        <Text style={authStyles.title}>{t('auth.creaNueva')}</Text>
        <Text style={authStyles.subtitle}>
          {t('auth.creaNuevaSub')}
        </Text>

        {/* New Password */}
        <AuthInput
          label={t('auth.nuevaContrasena')}
          placeholder="StaySafe2024!"
          value={password}
          onChangeText={setPassword}
          isPassword
        />

        {/* Strength Meter */}
        <PasswordStrengthMeter password={password} />

        {/* Confirm Password */}
        <AuthInput
          label={t('auth.confirmar')}
          placeholder={t('auth.repite')}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          isPassword
        />

        {/* Update Button */}
        <View style={authStyles.buttonContainer}>
          <Button
            onPress={handleActualizar}
            variant="success"
            loading={guardando}
            disabled={!password || password !== confirmPassword}
          >
            {t('auth.actualizar')}
          </Button>
        </View>

        {noCoinciden || error ? (
          <Text style={{ color: palette.colors.dangerAccent, textAlign: 'center', marginTop: 12 }}>
            {error ?? t('auth.noCoinciden')}
          </Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
