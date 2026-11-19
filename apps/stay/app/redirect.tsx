import { useEffect } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { LoadingView } from '@stay/ui';

/**
 * Destino del deep link `stay://redirect?code=...` con el que Cognito vuelve
 * del login con Google (ver packages/auth/src/google.ts).
 *
 * expo-auth-session ya recibe el código por su cuenta, pero en Android el
 * enlace también llega a expo-router y, sin esta ruta, se mostraba la
 * pantalla "Unmatched Route". Aquí solo se vuelve a la pantalla anterior
 * (login o registro), que termina el flujo y navega según el rol. Si la app
 * se abrió en frío desde el enlace, el splash decide adónde ir.
 */
export default function OAuthRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }, [router]);

  return (
    <View style={{ flex: 1 }}>
      <LoadingView />
    </View>
  );
}
