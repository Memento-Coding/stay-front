import { View, Image, ImageSourcePropType, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { createTripsStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { Calendar, MapPin } from 'lucide-react-native';

type TripCardProps = {
  title: string;
  dateRange: string;
  savedPlaces: number;
  image: ImageSourcePropType;
  companions: string[];
  onPressDetails?: () => void;
};

export default function TripCard({
  title,
  dateRange,
  savedPlaces,
  image,
  companions,
  onPressDetails,
}: TripCardProps) {
  const tripsStyles = useThemedStyles(createTripsStyles);
  const { palette } = useTheme();
  return (
    <View style={tripsStyles.tripCard}>
      {/* Image */}
      <Image source={image} style={tripsStyles.tripCardImage} resizeMode="cover" />

      {/* Content */}
      <View style={tripsStyles.tripCardContent}>
        <Text style={tripsStyles.tripCardTitle}>{title}</Text>

        {/* Date info */}
        <View style={tripsStyles.tripCardInfoRow}>
          <Calendar size={14} color={palette.colors.text.tertiary} />
          <Text style={tripsStyles.tripCardInfoText}>{dateRange}</Text>
        </View>

        {/* Saved places */}
        <View style={tripsStyles.tripCardInfoRow}>
          <MapPin size={14} color={palette.colors.text.tertiary} />
          <Text style={tripsStyles.tripCardInfoText}>
            {savedPlaces} sitios guardados
          </Text>
        </View>

        {/* Footer: Avatars + Button */}
        <View style={tripsStyles.tripCardFooter}>
          {/* Overlapping avatars */}
          <View style={tripsStyles.avatarsRow}>
            {companions.slice(0, 4).map((uri, index) => (
              <Image
                key={uri}
                source={{ uri }}
                style={[
                  tripsStyles.avatarCircle,
                  index === 0 && tripsStyles.avatarFirst,
                ]}
              />
            ))}
          </View>

          {/* Details button */}
          <Pressable style={tripsStyles.tripCardButton} onPress={onPressDetails}>
            <Text style={tripsStyles.tripCardButtonText}>Ver detalles</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
