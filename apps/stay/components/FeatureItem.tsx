import { View } from 'react-native';
import { Text } from '@stay/ui';
import { premiumStyles } from '@stay/styles';
import { colors } from '@stay/styles';
import {
  BellOff,
  Map,
  CalendarCheck,
} from 'lucide-react-native';

type FeatureItemProps = {
  icon: string;
  title: string;
  description: string;
};

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  BellOff,
  Map,
  CalendarCheck,
};

export default function FeatureItem({ icon, title, description }: FeatureItemProps) {
  const IconComponent = ICON_MAP[icon] || BellOff;

  return (
    <View style={premiumStyles.featureRow}>
      <View style={premiumStyles.featureIcon}>
        <IconComponent size={20} color={colors.primary} />
      </View>
      <View style={premiumStyles.featureContent}>
        <Text style={premiumStyles.featureTitle}>{title}</Text>
        <Text style={premiumStyles.featureDescription}>{description}</Text>
      </View>
    </View>
  );
}
