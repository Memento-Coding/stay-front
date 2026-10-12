import { View } from 'react-native';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { LoadingView } from '@stay/ui';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      router.replace('/onboarding');
    }, 800);

    return () => clearTimeout(timeoutId);
  }, [router]);

  return (
    <View style={{ flex: 1 }}>
      <LoadingView />
    </View>
  );
}