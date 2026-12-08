import { View, Pressable, ScrollView } from 'react-native';
import { Text, Button, AuthInput } from '@stay/ui';
import { createAuthStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { solicitarCodigoRecuperacion, PasswordResetError } from '@stay/auth';
import { ChevronLeft, ShieldCheck } from 'lucide-react-native';
import { t } from '@stay/i18n';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const authStyles = useThemedStyles(createAuthStyles);
  const { palette } = useTheme();

  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleEnviar = async () => {
    if (!correoValido || enviando) return;
    setError(null);
    setEnviando(true);
    try {
      await solicitarCodigoRecuperacion(email);
      router.push({ pathname: '/auth/verify-code', params: { correo: email.trim() } } as never);
    } catch (err) {
      setError(
        err instanceof PasswordResetError
          ? err.message
          : t('auth.errEnviarCodigo'),
      );
    } finally {
      setEnviando(false);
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
          <Text style={authStyles.headerTitle}>Stay</Text>
        </View>

        {/* Lock Icon */}
        <View style={authStyles.lockIconContainer}>
          <ShieldCheck size={36} color={palette.colors.tertiary} />
        </View>

        {/* Title */}
        <Text style={authStyles.title}>{t('auth.olvidaste')}</Text>
        <Text style={authStyles.subtitle}>
          {t('auth.olvidasteSub')}
        </Text>

        {/* Email Input */}
        <AuthInput
          label={t('auth.correoMayus')}
          placeholder="ejemplo@correo.com"
          value={email}
          onChangeText={(t) => {
            setEmail(t);
            setError(null);
          }}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Send Code Button */}
        <View style={authStyles.buttonContainer}>
          <Button
            onPress={handleEnviar}
            variant="success"
            loading={enviando}
            disabled={!correoValido}
          >
            {t('auth.enviarCodigo')}
          </Button>
        </View>

        {error ? (
          <Text style={{ color: palette.colors.dangerAccent, textAlign: 'center', marginTop: 12 }}>
            {error}
          </Text>
        ) : null}

        {/* Back to login */}
        <Pressable style={authStyles.backToLogin} onPress={() => router.push('/auth/login')}>
          <Text style={authStyles.backToLoginText}>{t('auth.volverLogin')}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
