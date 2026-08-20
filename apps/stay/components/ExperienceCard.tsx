import { View, Image, ImageSourcePropType } from 'react-native';
import { Text } from '@stay/ui';
import { homeStyles } from '@stay/styles';

type ExperienceCardProps = {
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
};

export default function ExperienceCard({ title, subtitle, image }: ExperienceCardProps) {
  return (
    <View style={homeStyles.experienceCard}>
      <Image source={image} style={homeStyles.experienceCardImage} resizeMode="cover" />
      <Text style={homeStyles.experienceCardTitle}>{title}</Text>
      <Text style={homeStyles.experienceCardSubtitle}>{subtitle}</Text>
    </View>
  );
}
