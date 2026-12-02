import { View } from 'react-native';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { LoadingView } from '@stay/ui';
import { useAuthStore, useOnboardingStore } from '@stay/store';
import { tomarRutaRetorno } from '../utils/idioma';

export default function SplashScreen() {
  const router = useRouter();
  const hasSeenOnboarding = useOnboardingStore((s) => s.hasSeenOnboarding);
  const onboardingHydrated = useOnboardingStore((s) => s.hydrated);
  const isOnboardingHydrated =
    onboardingHydrated || (useOnboardingStore.persist?.hasHydrated?.() ?? false);

  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const authHydrated = useAuthStore((s) => s.hydrated);
  const isAuthHydrated =
    authHydrated || (useAuthStore.persist?.hasHydrated?.() ?? false);
  const userData = useAuthStore((s) => s.userData ?? s.usuario);

  const isHydrated = isOnboardingHydrated && isAuthHydrated;

  useEffect(() => {
    if (!isHydrated) return;

    const timeoutId = setTimeout(() => {
      // 1. Si hasSeenOnboarding es false ➔ Renderizar flujo de Onboarding
      if (!hasSeenOnboarding) {
        router.replace('/onboarding');
      }
      // 2. Si hasSeenOnboarding es true Y isAuthenticated es false ➔ Renderizar flujo de Autenticación
      else if (!isAuthenticated) {
        router.replace('/auth/login');
      }
      // 3. Si hasSeenOnboarding es true Y isAuthenticated es true ➔ Renderizar la Aplicación Principal (Home/Tabs)
      else {
        // Tras cambiar de idioma se vuelve a la pantalla donde se cambió.
        const targetRoute =
          tomarRutaRetorno() ??
          (userData?.rol === 'Propietario'
            ? '/(owner)/(tabs)/dashboard'
            : '/(tabs)/home');
        router.replace(targetRoute as never);
      }
    }, 800);

    return () => clearTimeout(timeoutId);
  }, [isHydrated, hasSeenOnboarding, isAuthenticated, userData, router]);

  return (
    <View style={{ flex: 1 }}>
      <LoadingView />
    </View>
  );
}

