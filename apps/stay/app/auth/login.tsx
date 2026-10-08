import { View } from 'react-native';
import {
  LoginForm,
  useLoginMutation,
  useGoogleLoginMutation,
  ApiError,
  GoogleAuthError,
} from '@stay/auth';
import { useRouter } from 'expo-router';
import { authStyles } from '@stay/styles';

const googleIcon = require('../../assets/images/google.png');

export default function LoginScreen() {
  const router = useRouter();
  const loginMutation = useLoginMutation();
  const googleMutation = useGoogleLoginMutation();

  const goHome = () => router.replace('/(tabs)/home');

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
    <View style={authStyles.container}>
      <LoginForm
        googleIcon={googleIcon}
        onSubmit={handleLogin}
        onGooglePress={handleGoogle}
        loading={loginMutation.isPending}
        googleLoading={googleMutation.isPending}
        errorMessage={errorMessage}
        onRegisterPress={() => router.push('/auth/register')}
        onForgotPasswordPress={() => router.push('/auth/forgot-password')}
      />
    </View>
  );
}
