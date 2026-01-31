import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, title: "Stay" }}>
      <Stack.Screen name="index" options={{ title: "Stay" }} />
      <Stack.Screen name="onboarding/index" options={{ title: "Onboarding" }} />
      <Stack.Screen name="auth/login" options={{ title: "Login" }} />
      <Stack.Screen name="auth/register" options={{ title: "Register" }} />
    </Stack>
  );
}
