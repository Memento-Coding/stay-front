import { View, Image, ImageSourcePropType } from 'react-native';
import { Text } from '@stay/ui';
import { homeStyles } from '@stay/styles';

type PromoCardProps = {
  badge: string;
  discount: string;
  description: string;
  image: ImageSourcePropType;
};

export default function PromoCard({ badge, discount, description, image }: PromoCardProps) {
  return (
    <View style={homeStyles.promoCard}>
      <Image source={image} style={homeStyles.promoCardImage} resizeMode="cover" />
      <View style={homeStyles.promoCardOverlay}>
        <View style={homeStyles.promoCardBadge}>
          <Text style={homeStyles.promoCardBadgeText}>{badge}</Text>
        </View>
        <Text style={homeStyles.promoCardDiscount}>{discount}</Text>
        <Text style={homeStyles.promoCardDescription}>{description}</Text>
      </View>
    </View>
  );
}
