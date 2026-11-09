import { View } from 'react-native';
import { Text } from '@stay/ui';

export function PlaceLocation() {
  return (
    <View style={{ gap: 8 }}>
      <Text variant="heading" style={{ fontSize: 18, fontWeight: '600' }}>
        Ubicación
      </Text>

      <Text variant="body" style={{ color: '#666' }}>
        Carrer de la Boqueria, 12, 08002 Barcelona, España
      </Text>

      <Text variant="caption" style={{ color: '#FF7A00', fontWeight: '500' }}>
        Ver en mapa →
      </Text>
    </View>
  );
}