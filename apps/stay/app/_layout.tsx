import { useEffect } from 'react';
import { Slot, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LDProvider } from '@launchdarkly/react-native-client-sdk';
import { ldClient } from './launchdarkly';
import { useFonts, Poppins_700Bold, Poppins_500Medium, Poppins_400Regular } from '@expo-google-fonts/poppins';

export default function RootLayout() {

  const [fontsLoaded] = useFonts({
    Poppins_700Bold,
    Poppins_500Medium,
    Poppins_400Regular,
  });

  useEffect(() => {
    ldClient.identify({
      kind: 'user',
      key: 'anonymous', // luego lo cambias por el userId real
    });
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <LDProvider client={ldClient}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, title: 'Stay' }}>
        <Stack.Screen name="index" options={{ title: 'Stay' }} />
        <Stack.Screen name="onboarding/index" options={{ title: 'Onboarding' }} />
        <Stack.Screen name="auth/login" options={{ title: 'Login' }} />
        <Stack.Screen name="auth/register" options={{ title: 'Register' }} />
      </Stack>
    </LDProvider>
  );
}
