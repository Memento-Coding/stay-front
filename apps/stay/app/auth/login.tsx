import { View, Pressable } from 'react-native';
import {
  LoginForm,
  useLoginMutation,
  useGoogleLoginMutation,
  ApiError,
  GoogleAuthError,
} from '@stay/auth';
import { useAuthStore } from '@stay/store';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { authStyles, ownerColors } from '@stay/styles';
import { Text } from '@stay/ui';
import { Building2 } from 'lucide-react-native';
import { postAuthRoute } from '../../utils/auth/redirectByRole';
import type { LoginResult } from '@stay/auth';

const googleIcon = require('../../assets/images/google.png');

export default function LoginScreen() {
  const router = useRouter();
  // Params al venir desde el registro: muestra aviso y prellena el correo.
  const { registrado, correo } = useLocalSearchParams<{
    registrado?: string;
    correo?: string;
  }>();
  const loginMutation = useLoginMutation();
  const googleMutation = useGoogleLoginMutation();
  const setSession = useAuthStore((s) => s.setSession);

  // Tras login: propietario va a su área; usuario pasa por preferencias.
  const goHome = (data: LoginResult) => {
    router.replace(postAuthRoute(data.usuario) as never);
  };

  const handleLogin = (correo: string, contrasena: string) => {
    loginMutation.mutate({ correo, contrasena }, { onSuccess: goHome });
  };

  const handleGoogle = () => {
    googleMutation.mutate(undefined, { onSuccess: goHome });
  };

  // TODO(temporal): acceso de propietario para desarrollo. Quitar cuando el
  // backend devuelva usuarios con rol "Propietario".
  const handleOwnerDev = () => {
    setSession(
      {
        id_usuario: 'dev-owner',
        nombre: 'Alejandro (Dev)',
        correo_electronico: 'owner@stay.dev',
        rol: 'Propietario',
      },
      { idToken: 'dev', accessToken: 'dev', refreshToken: 'dev' },
    );
    router.replace('/(owner)/(tabs)/dashboard');
  };

  // TODO(temporal): usuario recién logueado SIN rol, para probar el onboarding
  // completo (tipo de cuenta -> preferencias / propietario).
  const handleUserDev = () => {
    const nuevoId = `dev-user-${Date.now()}`;
    setSession(
      {
        id_usuario: nuevoId,
        nombre: 'Usuario Dev',
        correo_electronico: 'user@stay.dev',
        rol: null,
      },
      { idToken: 'dev', accessToken: 'dev', refreshToken: 'dev' },
    );
    router.replace('/onboarding/seleccion-cuenta');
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
        initialEmail={typeof correo === 'string' ? correo : undefined}
        infoMessage={
          registrado === '1'
            ? 'Cuenta creada con éxito. Inicia sesión para continuar.'
            : undefined
        }
        onRegisterPress={() => router.push('/auth/register')}
        onForgotPasswordPress={() => router.push('/auth/forgot-password')}
      />

      {/* TODO(temporal): acceso rápido al área de propietario en desarrollo. */}
      {__DEV__ && (
        <Pressable
          onPress={handleOwnerDev}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            marginTop: 16,
            paddingVertical: 14,
            borderRadius: 9999,
            backgroundColor: ownerColors.surfaceContainer,
            borderWidth: 1,
            borderColor: ownerColors.secondary,
          }}
        >
          <Building2 size={18} color={ownerColors.secondary} />
          <Text style={{ color: ownerColors.secondary, fontWeight: '700' }}>
            Entrar como Propietario (dev)
          </Text>
        </Pressable>
      )}

      {/* TODO(temporal): usuario nuevo para probar preferencias en desarrollo. */}
      {__DEV__ && (
        <Pressable
          onPress={handleUserDev}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            marginTop: 10,
            paddingVertical: 14,
            borderRadius: 9999,
            backgroundColor: ownerColors.surfaceContainer,
            borderWidth: 1,
            borderColor: ownerColors.primary,
          }}
        >
          <Text style={{ color: ownerColors.primary, fontWeight: '700' }}>
            Usuario nuevo → Onboarding (dev)
          </Text>
        </Pressable>
      )}
    </View>
  );
}
