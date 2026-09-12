import { View, Image, ImageSourcePropType, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { homeStyles } from '@stay/styles';
import { MapPin } from 'lucide-react-native';
import { colors } from '@stay/styles';
import { useRouter } from 'expo-router';

type EventCardProps = {
  id: string;
  title: string;
  location: string;
  image: ImageSourcePropType;
  badge?: string;
};

export default function EventCard({ id, title, location, image, badge }: EventCardProps) {
  const router = useRouter();

  return (
    <Pressable style={homeStyles.eventCard} onPress={() => router.push(`/place/${id}`)}>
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
    </Pressable>
  );
}
