import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { LDProvider } from '@launchdarkly/react-native-client-sdk';
import { QueryProvider } from '@stay/query';
import { ldClient } from './launchdarkly';

export default function RootLayout() {
  useEffect(() => {
    ldClient.identify({
      kind: 'user',
      key: 'anonymous', // luego lo cambias por el userId real
    });
  }, []);

  return (
    <LDProvider client={ldClient}>
      <QueryProvider>
        <Stack screenOptions={{ headerShown: false, title: 'Stay' }}>
          <Stack.Screen name="index" options={{ title: 'Stay' }} />
          <Stack.Screen name="onboarding/index" options={{ title: 'Onboarding' }} />
          <Stack.Screen name="onboarding/seleccion-cuenta" options={{ title: 'Tipo de cuenta' }} />
          <Stack.Screen name="onboarding/verificacion-propietario" options={{ title: 'Verificación' }} />
          <Stack.Screen name="auth/login" options={{ title: 'Login' }} />
          <Stack.Screen name="auth/register" options={{ title: 'Register' }} />
          <Stack.Screen name="auth/forgot-password" options={{ title: 'Forgot Password' }} />
          <Stack.Screen name="auth/verify-code" options={{ title: 'Verify Code' }} />
          <Stack.Screen name="auth/reset-password" options={{ title: 'Reset Password' }} />
          <Stack.Screen name="preferencias/index" options={{ title: 'Preferencias' }} />
          <Stack.Screen name="(tabs)" options={{ title: 'Home' }} />
          <Stack.Screen name="(owner)" options={{ title: 'Propietario' }} />
          <Stack.Screen name="place/[id]" options={{ title: 'Detalle' }} />
          <Stack.Screen name="support/index" options={{ title: 'Soporte' }} />
          <Stack.Screen name="agente/index" options={{ title: 'Planificador IA' }} />
          <Stack.Screen name="premium/index" options={{ title: 'Premium', presentation: 'modal' }} />
          <Stack.Screen name="core/index" options={{ title: 'Home' }} />
        </Stack>
      </QueryProvider>
    </LDProvider>
  );
}
