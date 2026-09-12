import { View, Image, ImageSourcePropType, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { placeDetailStyles } from '@stay/styles';

type SimilarPlaceCardProps = {
  name: string;
  image: ImageSourcePropType;
  onPress?: () => void;
};

export default function SimilarPlaceCard({ name, image, onPress }: SimilarPlaceCardProps) {
  return (
    <Pressable style={placeDetailStyles.similarCard} onPress={onPress}>
      <Image source={image} style={placeDetailStyles.similarCardImage} resizeMode="cover" />
      <Text style={placeDetailStyles.similarCardTitle}>{name}</Text>
    </Pressable>
  );
}
