import { View, Pressable, type StyleProp, type ViewStyle } from 'react-native';
import { memo } from 'react';
import { Text } from '@stay/ui';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { MapPin, Star } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { ImagenConRespaldo } from './ImagenConRespaldo';

type ExperienceCardProps = {
  id: string;
  title: string;
  subtitle: string;
  foto?: string | null;
  rating?: number;
  reviews?: number;
  style?: StyleProp<ViewStyle>;
};

function ExperienceCard({
  id,
  title,
  subtitle,
  foto,
  rating = 0,
  reviews = 0,
  style,
}: ExperienceCardProps) {
  const router = useRouter();
  const homeStyles = useThemedStyles(createHomeStyles);
  const { palette } = useTheme();
  const valoracion = reviews > 0 ? `${rating.toFixed(1)} de 5, ${reviews} reseñas` : 'sin reseñas';

  return (
    <Pressable
      style={[homeStyles.experienceCard, style]}
      onPress={() => router.push({ pathname: '/place/[id]', params: { id } })}
      accessibilityRole="button"
      accessibilityLabel={`Lugar: ${title}. ${subtitle}. ${valoracion}`}
      accessibilityHint="Abre el detalle del lugar."
    >
      <ImagenConRespaldo uri={foto} id={id} tipo="lugar" style={homeStyles.experienceCardImage} />
      <Text style={homeStyles.experienceCardTitle} numberOfLines={2}>
        {title}
      </Text>
      <View style={homeStyles.eventCardLocationRow}>
        <MapPin size={12} color={palette.colors.text.tertiary} />
        <Text style={homeStyles.experienceCardSubtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
      {reviews > 0 ? (
        <View style={homeStyles.eventCardLocationRow}>
          <Star size={12} color={palette.colors.secondary} fill={palette.colors.secondary} />
          <Text style={[homeStyles.experienceCardSubtitle, { fontVariant: ['tabular-nums'] }]}>
            {rating.toFixed(1)} ({reviews})
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

export default memo(ExperienceCard);
