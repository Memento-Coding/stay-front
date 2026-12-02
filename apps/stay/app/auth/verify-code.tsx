import { View, Pressable, ScrollView } from 'react-native';
import { Text, Button, OTPInput } from '@stay/ui';
import { createAuthStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState, useEffect, useRef, useCallback } from 'react';
import { solicitarCodigoRecuperacion, PasswordResetError } from '@stay/auth';
import { ChevronLeft } from 'lucide-react-native';
import { t } from '@stay/i18n';

export default function VerifyCodeScreen() {
  const router = useRouter();
  const authStyles = useThemedStyles(createAuthStyles);
  const { palette } = useTheme();
  const [code, setCode] = useState('');
  const { correo } = useLocalSearchParams<{ correo?: string }>();
  const [timer, setTimer] = useState(59);
  const [reenviando, setReenviando] = useState(false);
  const [aviso, setAviso] = useState<{ texto: string; error: boolean } | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const iniciarTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTimer(59);
    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => {
    iniciarTimer();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [iniciarTimer]);

  const handleReenviar = async () => {
    if (timer > 0 || reenviando || !correo) return;
    setReenviando(true);
    setAviso(null);
    try {
      await solicitarCodigoRecuperacion(correo);
      setAviso({ texto: t('auth.codigoNuevo'), error: false });
      iniciarTimer();
    } catch (err) {
      setAviso({
        texto:
          err instanceof PasswordResetError
            ? err.message
            : t('auth.errReenviar'),
        error: true,
      });
    } finally {
      setReenviando(false);
    }
  };

  // Cognito valida el código al fijar la contraseña (ConfirmForgotPassword),
  // así que aquí solo se recoge y se pasa a la siguiente pantalla.
  const handleVerificar = () => {
    if (code.length < 6 || !correo) return;
    router.push({ pathname: '/auth/reset-password', params: { correo, codigo: code } } as never);
  };

  const formattedTimer = `00:${timer.toString().padStart(2, '0')}`;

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

        {/* Title */}
        <Text style={authStyles.title}>{t('auth.verifica')}</Text>
        <Text style={authStyles.subtitle}>
          {t('auth.enviamosA', { correo: correo ?? t('auth.tuCorreo') })}
        </Text>

        {/* OTP Input */}
        <OTPInput value={code} onChange={setCode} />

        {/* Resend */}
        <View style={authStyles.resendContainer}>
          <Pressable onPress={handleReenviar} disabled={timer > 0 || reenviando} hitSlop={8}>
            <Text style={[authStyles.resendText, timer === 0 && { color: palette.colors.primary }]}>
              {timer > 0
                ? t('auth.reenviarEn', { tiempo: formattedTimer })
                : reenviando
                  ? t('auth.reenviando')
                  : t('auth.reenviar')}
            </Text>
          </Pressable>
          {aviso ? (
            <Text
              style={{
                color: aviso.error ? palette.colors.dangerAccent : palette.colors.primary,
                textAlign: 'center',
                marginTop: 8,
              }}
            >
              {aviso.texto}
            </Text>
          ) : null}
          <Text style={authStyles.resendHint}>
            {t('auth.expira')}
          </Text>
        </View>

        {/* Verify Button */}
        <View style={authStyles.buttonContainer}>
          <Button
            onPress={handleVerificar}
            variant="success"
            disabled={code.length < 6 || !correo}
          >
            {t('auth.verificar')}
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
