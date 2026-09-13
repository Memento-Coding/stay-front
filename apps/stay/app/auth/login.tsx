import { View } from 'react-native';
import { LoginForm, useLoginMutation, ApiError } from '@stay/auth';
import { useRouter } from 'expo-router';
import { authStyles } from '@stay/styles';

const googleIcon = require('../../assets/images/google.png');

export default function LoginScreen() {
  const router = useRouter();
  const loginMutation = useLoginMutation();

  const handleLogin = (correo: string, contrasena: string) => {
    loginMutation.mutate(
      { correo, contrasena },
      {
        onSuccess: () => {
          router.replace('/(tabs)/home');
        },
      },
    );
  };

  const errorMessage = loginMutation.error
    ? loginMutation.error instanceof ApiError
      ? loginMutation.error.message
      : 'No se pudo iniciar sesión. Inténtalo de nuevo.'
    : undefined;

  return (
    <View style={authStyles.container}>
      <LoginForm
        googleIcon={googleIcon}
        onSubmit={handleLogin}
        loading={loginMutation.isPending}
        errorMessage={errorMessage}
        onRegisterPress={() => router.push('/auth/register')}
        onForgotPasswordPress={() => router.push('/auth/forgot-password')}
      />
    </View>
  );
}
