import { View, Pressable, ScrollView } from 'react-native';
import { Text, Button, AuthInput } from '@stay/ui';
import { createAuthStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { solicitarCodigoRecuperacion, PasswordResetError } from '@stay/auth';
import { ChevronLeft, ShieldCheck } from 'lucide-react-native';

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
          : 'No pudimos enviar el código. Inténtalo de nuevo.',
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
          <Pressable style={authStyles.backButton} onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Volver">
            <ChevronLeft size={20} color={palette.colors.text.primary} />
          </Pressable>
          <Text style={authStyles.headerTitle}>Stay</Text>
        </View>

        {/* Lock Icon */}
        <View style={authStyles.lockIconContainer}>
          <ShieldCheck size={36} color={palette.colors.tertiary} />
        </View>

        {/* Title */}
        <Text style={authStyles.title}>¿Olvidaste tu contraseña?</Text>
        <Text style={authStyles.subtitle}>
          Introduce tu correo electrónico y te{'\n'}enviaremos un código para restablecer tu{'\n'}contraseña.
        </Text>

        {/* Email Input */}
        <AuthInput
          label="CORREO ELECTRÓNICO"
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
            Enviar código
          </Button>
        </View>

        {error ? (
          <Text style={{ color: palette.colors.dangerAccent, textAlign: 'center', marginTop: 12 }}>
            {error}
          </Text>
        ) : null}

        {/* Back to login */}
        <Pressable style={authStyles.backToLogin} onPress={() => router.push('/auth/login')}>
          <Text style={authStyles.backToLoginText}>Volver al inicio de sesión</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
