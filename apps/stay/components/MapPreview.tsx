import { View, Image, ImageSourcePropType, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { createPlaceDetailStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';

type MapPreviewProps = {
  /** Opcional: sin clave de Google Static Maps no hay imagen que mostrar. */
  mapImage?: ImageSourcePropType;
  address: string;
  city: string;
  linkText: string;
  onPressLink?: () => void;
};

export default function MapPreview({ mapImage, address, city, linkText, onPressLink }: MapPreviewProps) {
  const placeDetailStyles = useThemedStyles(createPlaceDetailStyles);
  return (
    <View style={placeDetailStyles.mapCard}>
      {mapImage ? (
        <Image source={mapImage} style={placeDetailStyles.mapImage} resizeMode="cover" accessible={false} />
      ) : null}
      <View style={placeDetailStyles.mapContent}>
        <Text style={placeDetailStyles.mapAddress}>{address}</Text>
        {city ? <Text style={placeDetailStyles.mapCity}>{city}</Text> : null}
        {onPressLink ? (
          <Pressable
            onPress={onPressLink}
            hitSlop={12}
            accessibilityRole="link"
            accessibilityLabel={`Ver ${address} en el mapa`}
            accessibilityHint="Abre la aplicación de mapas."
          >
            <Text style={placeDetailStyles.mapLink}>{linkText}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
