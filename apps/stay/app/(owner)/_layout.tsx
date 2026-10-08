import { Stack } from 'expo-router';
import { ownerColors } from '@stay/styles';

/**
 * Stack raíz del área de Propietario.
 * Contiene el grupo de tabs y las pantallas apiladas (detalle / creación).
 */
export default function OwnerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: ownerColors.surface },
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
