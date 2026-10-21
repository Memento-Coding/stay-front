import { View, Pressable, ScrollView } from 'react-native';
import { Text, Button, OTPInput } from '@stay/ui';
import { createAuthStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState, useEffect, useRef } from 'react';
import { ChevronLeft } from 'lucide-react-native';

export default function VerifyCodeScreen() {
  const router = useRouter();
  const authStyles = useThemedStyles(createAuthStyles);
  const { palette } = useTheme();
  const [code, setCode] = useState('');
  const [timer, setTimer] = useState(59);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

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
          <Pressable style={authStyles.backButton} onPress={() => router.back()}>
            <ChevronLeft size={20} color={palette.colors.text.primary} />
          </Pressable>
          <Text style={authStyles.headerTitle}>Stay</Text>
        </View>

        {/* Title */}
        <Text style={authStyles.title}>Verifica tu correo</Text>
        <Text style={authStyles.subtitle}>
          Hemos enviado un código de 6 dígitos a{'\n'}tu correo electrónico.
        </Text>

        {/* OTP Input */}
        <OTPInput value={code} onChange={setCode} />

        {/* Resend */}
        <View style={authStyles.resendContainer}>
          <Text style={authStyles.resendText}>
            Reenviar código ({formattedTimer})
          </Text>
          <Text style={authStyles.resendHint}>
            El código expirará en 10 minutos. No compartas este código{'\n'}con nadie.
          </Text>
        </View>

        {/* Verify Button */}
        <View style={authStyles.buttonContainer}>
          <Button
            onPress={() => router.push('/auth/reset-password')}
            variant="success"
            disabled={code.length < 6}
          >
            Verificar código
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
