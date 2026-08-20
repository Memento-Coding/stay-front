import { View, Pressable, ScrollView } from 'react-native';
import { Text, Button } from '@stay/ui';
import { authStyles } from '@stay/styles';
import { colors } from '@stay/styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ChevronLeft, ShieldCheck } from 'lucide-react-native';
import AuthInput from '../../components/auth/AuthInput';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');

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
            <ChevronLeft size={20} color={colors.text.primary} />
          </Pressable>
          <Text style={authStyles.headerTitle}>Stay</Text>
        </View>

        {/* Lock Icon */}
        <View style={authStyles.lockIconContainer}>
          <ShieldCheck size={36} color={colors.tertiary} />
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
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Send Code Button */}
        <View style={authStyles.buttonContainer}>
          <Button onPress={() => router.push('/auth/verify-code')} variant="success">
            Enviar código
          </Button>
        </View>

        {/* Back to login */}
        <Pressable style={authStyles.backToLogin} onPress={() => router.push('/auth/login')}>
          <Text style={authStyles.backToLoginText}>Volver al inicio de sesión</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
