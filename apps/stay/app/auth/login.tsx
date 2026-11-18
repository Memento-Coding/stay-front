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
  LoginForm,
  useLoginMutation,
  useGoogleLoginMutation,
  ApiError,
  GoogleAuthError,
} from '@stay/auth';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { createAuthStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';
import { postAuthRoute } from '../../utils/auth/redirectByRole';
import type { LoginResult } from '@stay/auth';

const googleIcon = require('../../assets/images/google.png');

export default function LoginScreen() {
  const router = useRouter();
  const authStyles = useThemedStyles(createAuthStyles);
  // Params al venir desde el registro: muestra aviso y prellena el correo.
  // También al volver de recuperar la contraseña.
  const { registrado, recuperado, correo } = useLocalSearchParams<{
    registrado?: string;
    recuperado?: string;
    correo?: string;
  }>();
  const loginMutation = useLoginMutation();
  const googleMutation = useGoogleLoginMutation();

  // Tras login: propietario va a su área; usuario pasa por preferencias.
  // La sesión ya la guarda useLoginMutation/useGoogleLoginMutation en onSuccess.
  const goHome = (data: LoginResult) => {
    router.replace(postAuthRoute(data.usuario) as never);
  };

  const handleLogin = (correo: string, contrasena: string) => {
    loginMutation.mutate({ correo, contrasena }, { onSuccess: goHome });
  };

  const handleGoogle = () => {
    googleMutation.mutate(undefined, { onSuccess: goHome });
  };

  // El error visible prioriza el del login por correo; si no, el de Google.
  const activeError = loginMutation.error ?? googleMutation.error;
  const errorMessage = activeError
    ? activeError instanceof ApiError || activeError instanceof GoogleAuthError
      ? activeError.message
      : 'No se pudo iniciar sesión. Inténtalo de nuevo.'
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
              <LoginForm
                googleIcon={googleIcon}
                onSubmit={handleLogin}
                onGooglePress={handleGoogle}
                loading={loginMutation.isPending}
                googleLoading={googleMutation.isPending}
                errorMessage={errorMessage}
                initialEmail={typeof correo === 'string' ? correo : undefined}
                infoMessage={
                  registrado === '1'
                    ? 'Cuenta creada con éxito. Inicia sesión para continuar.'
                    : recuperado === '1'
                      ? 'Contraseña actualizada. Inicia sesión con tu nueva contraseña.'
                      : undefined
                }
                onRegisterPress={() => router.push('/auth/register')}
                onForgotPasswordPress={() => router.push('/auth/forgot-password')}
              />
            </View>
          </TouchableWithoutFeedback>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}


