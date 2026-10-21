import { View, Image, ImageSourcePropType, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { createPlaceDetailStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';

type MapPreviewProps = {
  mapImage: ImageSourcePropType;
  address: string;
  city: string;
  linkText: string;
  onPressLink?: () => void;
};

export default function MapPreview({ mapImage, address, city, linkText, onPressLink }: MapPreviewProps) {
  const placeDetailStyles = useThemedStyles(createPlaceDetailStyles);
  return (
    <View style={placeDetailStyles.mapCard}>
      <Image source={mapImage} style={placeDetailStyles.mapImage} resizeMode="cover" />
      <View style={placeDetailStyles.mapContent}>
        <Text style={placeDetailStyles.mapAddress}>{address}</Text>
        <Text style={placeDetailStyles.mapCity}>{city}</Text>
        <Pressable onPress={onPressLink}>
          <Text style={placeDetailStyles.mapLink}>{linkText}</Text>
        </Pressable>
      </View>
    </View>
  );
}
