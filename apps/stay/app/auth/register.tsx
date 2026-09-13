import { View } from 'react-native';
import { RegisterForm, useRegisterMutation, ApiError, type Rol } from '@stay/auth';
import { useRouter } from 'expo-router';
import { authStyles } from '@stay/styles';

const googleIcon = require('../../assets/images/google.png');

export default function RegisterScreen() {
  const router = useRouter();
  const registerMutation = useRegisterMutation();

  const handleRegister = (
    nombre: string,
    correo: string,
    contrasena: string,
    rol: Rol,
  ) => {
    registerMutation.mutate(
      { nombre, correo, contrasena, rol },
      {
        onSuccess: () => {
          router.replace('/(tabs)/home');
        },
      },
    );
  };

  const errorMessage = registerMutation.error
    ? registerMutation.error instanceof ApiError
      ? registerMutation.error.message
      : 'No se pudo completar el registro. Inténtalo de nuevo.'
    : undefined;

  return (
    <View style={authStyles.container}>
      <RegisterForm
        googleIcon={googleIcon}
        onSubmit={handleRegister}
        loading={registerMutation.isPending}
        errorMessage={errorMessage}
        onLoginPress={() => router.push('/auth/login')}
      />
    </View>
  );
}
