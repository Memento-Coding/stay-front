import { View, Image, ImageSourcePropType, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { createPlaceDetailStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';

type SimilarPlaceCardProps = {
  name: string;
  image: ImageSourcePropType;
  onPress?: () => void;
};

export default function SimilarPlaceCard({ name, image, onPress }: SimilarPlaceCardProps) {
  const placeDetailStyles = useThemedStyles(createPlaceDetailStyles);
  return (
    <Pressable style={placeDetailStyles.similarCard} onPress={onPress}>
      <Image source={image} style={placeDetailStyles.similarCardImage} resizeMode="cover" />
      <Text style={placeDetailStyles.similarCardTitle}>{name}</Text>
    </Pressable>
  );
}
