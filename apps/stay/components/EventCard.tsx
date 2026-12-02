import { View, Pressable, type StyleProp, type ViewStyle } from 'react-native';
import { memo } from 'react';
import { Text } from '@stay/ui';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { Calendar } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { ImagenConRespaldo } from './ImagenConRespaldo';

type EventCardProps = {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  foto?: string | null;
  style?: StyleProp<ViewStyle>;
};

function EventCard({ id, title, subtitle, badge, rating = 0, reviews = 0, foto, style }: EventCardProps) {
  const router = useRouter();
  const homeStyles = useThemedStyles(createHomeStyles);
  const { palette } = useTheme();
  const valoracion = reviews > 0 ? `${rating.toFixed(1)} de 5, ${reviews} reseñas` : 'sin reseñas';

  return (
    <Pressable
      style={[homeStyles.eventCard, style]}
      onPress={() => router.push({ pathname: '/evento/[id]', params: { id } })}
      accessibilityRole="button"
      accessibilityLabel={`Evento: ${title}. ${subtitle}. ${valoracion}`}
      accessibilityHint="Abre el detalle del evento."
    >
      <View>
        <ImagenConRespaldo uri={foto} id={id} tipo="evento" style={homeStyles.eventCardImage} />
        {badge ? (
          <View style={homeStyles.eventCardBadge}>
            <Text style={homeStyles.eventCardBadgeText}>{badge}</Text>
          </View>
        ) : null}
      </View>
      <Text style={homeStyles.eventCardTitle} numberOfLines={2}>
        {title}
      </Text>
      <View style={homeStyles.eventCardLocationRow}>
        <Calendar size={12} color={palette.colors.text.tertiary} />
        <Text style={homeStyles.eventCardLocation} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
    </Pressable>
  );
}

export default memo(EventCard);
