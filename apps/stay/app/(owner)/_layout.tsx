import { Stack } from 'expo-router';
import { useTheme } from '@stay/theme';

/**
 * Stack raíz del área de Propietario.
 * Contiene el grupo de tabs y las pantallas apiladas (detalle / creación).
 */
export default function OwnerLayout() {
  const { palette } = useTheme();
  return (
    <Stack
      id={undefined}
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: palette.ownerColors.surface },
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="propiedades/crear" />
      <Stack.Screen name="propiedades/[id]" />
      <Stack.Screen name="eventos/crear" />
      <Stack.Screen name="eventos/[id]" />
    </Stack>
  );
}
