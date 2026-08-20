import { View, Image, ImageSourcePropType } from 'react-native';
import { Text } from '@stay/ui';
import { homeStyles } from '@stay/styles';
import { MapPin } from 'lucide-react-native';
import { colors } from '@stay/styles';

type EventCardProps = {
  title: string;
  location: string;
  image: ImageSourcePropType;
  badge?: string;
};

export default function EventCard({ title, location, image, badge }: EventCardProps) {
  return (
    <View style={homeStyles.eventCard}>
      <View>
        <Image source={image} style={homeStyles.eventCardImage} resizeMode="cover" />
        {badge && (
          <View style={homeStyles.eventCardBadge}>
            <Text style={homeStyles.eventCardBadgeText}>{badge}</Text>
          </View>
        )}
      </View>
      <Text style={homeStyles.eventCardTitle}>{title}</Text>
      <View style={homeStyles.eventCardLocationRow}>
        <MapPin size={12} color={colors.text.tertiary} />
        <Text style={homeStyles.eventCardLocation}>{location}</Text>
      </View>
    </View>
  );
}
