import { View, Pressable, type StyleProp, type ViewStyle } from 'react-native';
import { memo } from 'react';
import { Text } from '@stay/ui';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { MapPin, Star } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { ImagenConRespaldo } from './ImagenConRespaldo';
import { t } from '@stay/i18n';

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
  const valoracion = reviews > 0 ? t('comun.valoracion', { prom: rating.toFixed(1), n: reviews }) : t('comun.sinResenas');

  return (
    <Pressable
      style={[homeStyles.experienceCard, style]}
      onPress={() => router.push({ pathname: '/place/[id]', params: { id } })}
      accessibilityRole="button"
      accessibilityLabel={t('comun.a11yLugar', { titulo: title, sub: subtitle, val: valoracion })}
      accessibilityHint={t('comun.hintLugar')}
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
