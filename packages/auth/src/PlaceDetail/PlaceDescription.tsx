import { View } from 'react-native';
import { Text } from '@stay/ui';

export function PlaceDescription() {
  return (
    <View style={{ gap: 8 }}>
      <Text variant="heading" style={{ fontSize: 18, fontWeight: '600' }}>
        Descripción
      </Text>

      <Text variant="body" style={{ color: '#666', lineHeight: 22 }}>
        Descubre los sabores auténticos del mediterráneo en el corazón de la ciudad.
        La Boqueria Central ofrece una experiencia gastronómica única con ingredientes
        frescos del mercado y una carta de vinos seleccionada para los paladares más exigentes.
      </Text>
    </View>
  );
}