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
      setError('Falta el código de verificación. Vuelve a solicitarlo.');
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
          : 'No pudimos actualizar la contraseña. Inténtalo de nuevo.',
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
          <Pressable style={authStyles.backButton} onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Volver">
            <ChevronLeft size={20} color={palette.colors.text.primary} />
          </Pressable>
          <Text style={authStyles.headerTitle}>Nueva contraseña</Text>
        </View>

        {/* Title */}
        <Text style={authStyles.title}>Crea una nueva{'\n'}contraseña</Text>
        <Text style={authStyles.subtitle}>
          Tu nueva contraseña debe ser diferente a las{'\n'}anteriores y cumplir con los requisitos de{'\n'}seguridad.
        </Text>

        {/* New Password */}
        <AuthInput
          label="Nueva contraseña"
          placeholder="StaySafe2024!"
          value={password}
          onChangeText={setPassword}
          isPassword
        />

        {/* Strength Meter */}
        <PasswordStrengthMeter password={password} />

        {/* Confirm Password */}
        <AuthInput
          label="Confirmar contraseña"
          placeholder="Repite tu contraseña"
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
            Actualizar contraseña
          </Button>
        </View>

        {noCoinciden || error ? (
          <Text style={{ color: palette.colors.dangerAccent, textAlign: 'center', marginTop: 12 }}>
            {error ?? 'Las contraseñas no coinciden.'}
          </Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
