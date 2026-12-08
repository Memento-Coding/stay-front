if (__DEV__) {
  require('../ReactotronConfig');
}

import { useEffect } from 'react';
import { Stack, usePathname, useRouter, useSegments } from 'expo-router';
import { LDProvider } from '@launchdarkly/react-native-client-sdk';
import { QueryProvider } from '@stay/query';
import { ThemeProvider } from '@stay/theme';
import { useIdioma } from '@stay/i18n';
import { getPalette } from '@stay/styles';
import { useAuthStore, useOnboardingStore } from '@stay/store';
import { ldClient } from './launchdarkly';
import { postAuthRoute } from '../utils/auth/redirectByRole';
import { esRutaCompartible, guardarRutaPendiente } from '../utils/compartir';

export default function RootLayout() {
  const router = useRouter();
  // string[]: sin los tipos generados por expo-router (.expo/types, p. ej. en CI)
  // useSegments() se tipa como una tupla de un elemento.
  const segments: string[] = useSegments();
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const authHydrated = useAuthStore((s) => s.hydrated);
  const hasSeenOnboarding = useOnboardingStore((s) => s.hasSeenOnboarding);
  const onboardingHydrated = useOnboardingStore((s) => s.hydrated);
  const userData = useAuthStore((s) => s.userData ?? s.usuario);
  // Al cambiar de idioma se vuelve a montar la navegación para que todas las
  // pantallas (también las que no están a la vista) se pinten en el nuevo idioma.
  const idioma = useIdioma();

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
    const isSplash = !segments[0] || segments[0] === 'index';

    // No interferir con la transición inicial del splash screen (index.tsx)
    if (isSplash) return;

    // Enlace compartido (stay://evento/{id}, stay://place/{id}) abierto sin
    // sesión: se recuerda para llevar ahí a la persona al llegar al home.
    if (!isAuthenticated && esRutaCompartible(pathname)) {
      guardarRutaPendiente(pathname);
    }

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
      // Con sesión solo se redirige desde login u onboarding de intro. Antes
      // se usaba una lista blanca de áreas ((tabs), (owner), preferencias) y
      // cualquier otra ruta interna (place/[id], evento/[id], agente,
      // support, premium) rebotaba al home nada más abrirse.
      if (!inAuthGroup && !inOnboarding) return;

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
  }, [isHydrated, isAuthenticated, hasSeenOnboarding, userData, segments, pathname, router]);


  return (
    <LDProvider client={ldClient}>
      <QueryProvider>
        <ThemeProvider getPalette={getPalette}>
          <Stack key={idioma} id={undefined} screenOptions={{ headerShown: false, title: 'Stay' }}>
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
          <Stack.Screen name="evento/[id]" options={{ title: 'Evento' }} />
          <Stack.Screen name="support/index" options={{ title: 'Soporte' }} />
          <Stack.Screen name="agente/index" options={{ title: 'Tu plan' }} />
          <Stack.Screen name="premium/index" options={{ title: 'Premium', presentation: 'modal' }} />
          <Stack.Screen name="core/index" options={{ title: 'Home' }} />
          <Stack.Screen name="redirect" options={{ title: 'Stay', animation: 'none' }} />
          </Stack>
        </ThemeProvider>
      </QueryProvider>
    </LDProvider>
  );
}
