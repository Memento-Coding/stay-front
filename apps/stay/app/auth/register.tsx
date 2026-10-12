import { View } from 'react-native';
import {
  RegisterForm,
  useRegisterMutation,
  useGoogleLoginMutation,
  ApiError,
  GoogleAuthError,
} from '@stay/auth';
import { useRouter } from 'expo-router';
import { authStyles } from '@stay/styles';
import { postAuthRoute } from '../../utils/auth/redirectByRole';
import type { LoginResult } from '@stay/auth';

const googleIcon = require('../../assets/images/google.png');

export default function RegisterScreen() {
  const router = useRouter();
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
    <View style={authStyles.container}>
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
  );
}
