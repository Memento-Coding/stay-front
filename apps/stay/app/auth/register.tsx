import { View } from 'react-native';
import {
  RegisterForm,
  useRegisterMutation,
  useGoogleLoginMutation,
  ApiError,
  GoogleAuthError,
  type Rol,
  type RegisterExtras,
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

  // Tras registro: usuario nuevo pasa por preferencias.
  const goHome = (data: LoginResult) => {
    router.replace(postAuthRoute(data.usuario) as never);
  };

  const handleRegister = (
    nombre: string,
    correo: string,
    contrasena: string,
    rol: Rol,
    extras: RegisterExtras,
  ) => {
    registerMutation.mutate(
      { nombre, correo, contrasena, rol, ...extras },
      { onSuccess: goHome },
    );
  };

  const handleGoogle = (rol: Rol) => {
    googleMutation.mutate({ rol }, { onSuccess: goHome });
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
