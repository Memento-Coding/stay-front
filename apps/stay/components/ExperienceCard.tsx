import { View, Image, ImageSourcePropType, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';
import { useRouter } from 'expo-router';

type ExperienceCardProps = {
  id: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
};

export default function ExperienceCard({ id, title, subtitle, image }: ExperienceCardProps) {
  const router = useRouter();
  const homeStyles = useThemedStyles(createHomeStyles);

  return (
    <Pressable style={homeStyles.experienceCard} onPress={() => router.push(`/place/${id}`)}>
      <Image source={image} style={homeStyles.experienceCardImage} resizeMode="cover" />
      <Text style={homeStyles.experienceCardTitle}>{title}</Text>
      <Text style={homeStyles.experienceCardSubtitle}>{subtitle}</Text>
    </Pressable>
  );
}
