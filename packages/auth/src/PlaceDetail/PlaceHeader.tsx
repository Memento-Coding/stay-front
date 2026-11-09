import { View } from 'react-native';
import { Text } from '@stay/ui';

export function PlaceHeader() {
  return (
    <View style={{ gap: 8 }}>
      <Text variant="caption" style={{ color: '#666' }}>RESTAURANTE · §§§</Text>

      <Text variant="heading" style={{ fontSize: 24, fontWeight: 'bold' }}>
        La Boqueria Central
      </Text>

      <Text variant="body" style={{ color: '#666' }}>
        ⭐ 4.8 · 120 reseñas · A 1.2 km de ti
      </Text>
    </View>
  );
}