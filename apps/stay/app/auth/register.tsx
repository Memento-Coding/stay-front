import {
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  RegisterForm,
  useRegisterMutation,
  useGoogleLoginMutation,
  ApiError,
  GoogleAuthError,
} from '@stay/auth';
import { useRouter } from 'expo-router';
import { createAuthStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';
import { postAuthRoute } from '../../utils/auth/redirectByRole';
import type { LoginResult } from '@stay/auth';

const googleIcon = require('../../assets/images/google.png');

export default function RegisterScreen() {
  const router = useRouter();
  const authStyles = useThemedStyles(createAuthStyles);
  const registerMutation = useRegisterMutation();
  const googleMutation = useGoogleLoginMutation();

  // Registro tradicional: NO auto-login. Tras crear la cuenta, enviamos al
  // usuario a iniciar sesión. El onboarding (tipo de cuenta, preferencias)
  // ocurre después del login.
  const handleRegister = (nombre: string, correo: string, contrasena: string) => {
    registerMutation.mutate(
      { nombre, correo, contrasena },
      {
        onSuccess: () => {
          router.replace({
            pathname: '/auth/login',
            params: { registrado: '1', correo },
          });
        },
      },
    );
  };

  // Google sí autentica directo (OAuth): va al onboarding post-login.
  const handleGoogle = () => {
    googleMutation.mutate(undefined, {
      onSuccess: (data: LoginResult) =>
        router.replace(postAuthRoute(data.usuario) as never),
    });
  };

  const activeError = registerMutation.error ?? googleMutation.error;
  const errorMessage = activeError
    ? activeError instanceof ApiError || activeError instanceof GoogleAuthError
      ? activeError.message
      : 'No se pudo completar el registro. Inténtalo de nuevo.'
    : undefined;

  return (
    <SafeAreaView style={authStyles.scrollContainer}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            paddingHorizontal: 24,
            paddingVertical: 24,
          }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <RegisterForm
                googleIcon={googleIcon}
                onSubmit={handleRegister}
                onGooglePress={handleGoogle}
                loading={registerMutation.isPending}
                googleLoading={googleMutation.isPending}
                errorMessage={errorMessage}
                onLoginPress={() => router.push('/auth/login')}
              />
            </View>
          </TouchableWithoutFeedback>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

