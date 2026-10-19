if (__DEV__) {
  require('../ReactotronConfig');
}

import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { LDProvider } from '@launchdarkly/react-native-client-sdk';
import { QueryProvider } from '@stay/query';
import { useAuthStore, useOnboardingStore } from '@stay/store';
import { ldClient } from './launchdarkly';
import { postAuthRoute } from '../utils/auth/redirectByRole';

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const authHydrated = useAuthStore((s) => s.hydrated);
  const hasSeenOnboarding = useOnboardingStore((s) => s.hasSeenOnboarding);
  const onboardingHydrated = useOnboardingStore((s) => s.hydrated);
  const userData = useAuthStore((s) => s.userData ?? s.usuario);

  const isHydrated =
    (authHydrated || (useAuthStore.persist?.hasHydrated?.() ?? false)) &&
    (onboardingHydrated || (useOnboardingStore.persist?.hasHydrated?.() ?? false));

  useEffect(() => {
    ldClient.identify({
      kind: 'user',
      key: userData?.id_usuario ?? 'anonymous',
    });
  }, [userData?.id_usuario]);

  useEffect(() => {
    if (!isHydrated) return;

    const inAuthGroup = segments[0] === 'auth';
    const inOnboarding = segments[0] === 'onboarding';
    const isSplash = segments.length === 0 || segments[0] === 'index';

    // No interferir con la transición inicial del splash screen (index.tsx)
    if (isSplash) return;

    if (!hasSeenOnboarding && !inOnboarding) {
      router.replace('/onboarding');
    } else if (hasSeenOnboarding && !isAuthenticated && !inAuthGroup) {
      router.replace('/auth/login');
    } else if (hasSeenOnboarding && isAuthenticated) {
      // Usuario autenticado: redirigir según su rol al recargar la app.
      // postAuthRoute devuelve:
      //   - '/onboarding/seleccion-cuenta'  → sin rol (usuario recién creado)
      //   - '/(owner)/(tabs)/dashboard'      → Propietario
      //   - '/preferencias'                  → Usuario sin preferencias
      const target = postAuthRoute(userData);

      // Sólo redirigir si la pantalla actual no es ya el destino correcto
      // para evitar bucles (p.ej. el usuario ya está en seleccion-cuenta).
      const currentPath = '/' + segments.join('/');
      const alreadyAtTarget =
        currentPath === target ||
        // Para rutas de tabs/owner no bloqueamos si ya están dentro del área correcta
        (target.includes('/(tabs)/') && segments[0] === '(tabs)') ||
        (target.includes('/(owner)/') && segments[0] === '(owner)') ||
        // No redirigir si ya está en onboarding/seleccion-cuenta o preferencias
        (target === '/onboarding/seleccion-cuenta' && inOnboarding) ||
        (target === '/preferencias' && segments[0] === 'preferencias');

      if (!alreadyAtTarget) {
        router.replace(target as never);
      }
    }
  }, [isHydrated, isAuthenticated, hasSeenOnboarding, userData, segments, router]);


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
