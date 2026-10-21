if (__DEV__) {
  require('../ReactotronConfig');
}

import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { LDProvider } from '@launchdarkly/react-native-client-sdk';
import { QueryProvider } from '@stay/query';
import { ThemeProvider } from '@stay/theme';
import { getPalette } from '@stay/styles';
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
    // La intro del onboarding (/onboarding/index) es pública.
    // Las rutas de configuración post-login requieren autenticación.
    const inOnboardingPostLogin =
      inOnboarding &&
      (segments[1] === 'seleccion-cuenta' ||
        segments[1] === 'verificacion-propietario');
    const isSplash = !segments[0] || segments[0] === ('index' as string);

    // No interferir con la transición inicial del splash screen (index.tsx)
    if (isSplash) return;

    if (!hasSeenOnboarding && !inOnboarding) {
      router.replace('/onboarding');
    } else if (
      hasSeenOnboarding &&
      !isAuthenticated &&
      !inAuthGroup &&
      !inOnboarding
    ) {
      router.replace('/auth/login');
    } else if (inOnboardingPostLogin && !isAuthenticated) {
      // Rutas de onboarding post-login sin sesión → login
      router.replace('/auth/login');
    } else if (hasSeenOnboarding && isAuthenticated) {
      // El layout solo interviene si el usuario está en un lugar que no
      // corresponde a su estado. Si ya está en su área, no tocamos nada.
      const inTabs = segments[0] === '(tabs)';
      const inOwner = segments[0] === '(owner)';
      const inPreferencias = segments[0] === 'preferencias';

      // Si ya está en un área "de destino", no redirigir — evita bucles.
      if (inTabs || inOwner || inPreferencias) return;

      // Si está en auth o en onboarding de intro, sí redirigir al destino.
      const target = postAuthRoute(userData);
      const currentPath = '/' + segments.join('/');
      const alreadyAtTarget =
        currentPath === target ||
        (target === '/onboarding/seleccion-cuenta' && inOnboarding);

      if (!alreadyAtTarget) {
        router.replace(target as never);
      }
    }
  }, [isHydrated, isAuthenticated, hasSeenOnboarding, userData, segments, router]);


  return (
    <LDProvider client={ldClient}>
      <QueryProvider>
        <ThemeProvider getPalette={getPalette}>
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
        </ThemeProvider>
      </QueryProvider>
    </LDProvider>
  );
}
