import { useEffect } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { LoadingView } from '@stay/ui';

/**
 * Destino del deep link `stay://logout` con el que Cognito vuelve tras cerrar
 * la sesión de la Hosted UI (ver `cerrarSesionGoogle` en
 * packages/auth/src/google.ts). En Android el enlace también llega a
 * expo-router; sin esta ruta se mostraría "Unmatched Route".
 */
export default function OAuthLogout() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/auth/login');
  }, [router]);

  return (
    <View style={{ flex: 1 }}>
      <LoadingView />
    </View>
  );
}
