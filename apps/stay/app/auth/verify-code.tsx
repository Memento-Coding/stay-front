import { View, Pressable, ScrollView } from 'react-native';
import { Text, Button, OTPInput } from '@stay/ui';
import { createAuthStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState, useEffect, useRef, useCallback } from 'react';
import { solicitarCodigoRecuperacion, PasswordResetError } from '@stay/auth';
import { ChevronLeft } from 'lucide-react-native';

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
      setAviso({ texto: 'Te enviamos un código nuevo.', error: false });
      iniciarTimer();
    } catch (err) {
      setAviso({
        texto:
          err instanceof PasswordResetError
            ? err.message
            : 'No pudimos reenviar el código. Inténtalo de nuevo.',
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
          <Pressable style={authStyles.backButton} onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Volver">
            <ChevronLeft size={20} color={palette.colors.text.primary} />
          </Pressable>
          <Text style={authStyles.headerTitle}>Stay</Text>
        </View>

        {/* Title */}
        <Text style={authStyles.title}>Verifica tu correo</Text>
        <Text style={authStyles.subtitle}>
          Hemos enviado un código de 6 dígitos a{'\n'}{correo ?? 'tu correo electrónico'}.
        </Text>

        {/* OTP Input */}
        <OTPInput value={code} onChange={setCode} />

        {/* Resend */}
        <View style={authStyles.resendContainer}>
          <Pressable onPress={handleReenviar} disabled={timer > 0 || reenviando} hitSlop={8}>
            <Text style={[authStyles.resendText, timer === 0 && { color: palette.colors.primary }]}>
              {timer > 0
                ? `Reenviar código (${formattedTimer})`
                : reenviando
                  ? 'Reenviando...'
                  : 'Reenviar código'}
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
            El código expirará en 10 minutos. No compartas este código{'\n'}con nadie.
          </Text>
        </View>

        {/* Verify Button */}
        <View style={authStyles.buttonContainer}>
          <Button
            onPress={handleVerificar}
            variant="success"
            disabled={code.length < 6 || !correo}
          >
            Verificar código
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
