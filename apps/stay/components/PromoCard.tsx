import { View, Image, ImageSourcePropType } from 'react-native';
import { Text } from '@stay/ui';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';

type PromoCardProps = {
  badge: string;
  discount: string;
  description: string;
  image: ImageSourcePropType;
};

export default function PromoCard({ badge, discount, description, image }: PromoCardProps) {
  const homeStyles = useThemedStyles(createHomeStyles);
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
