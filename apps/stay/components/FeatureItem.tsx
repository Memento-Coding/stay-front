import { View } from 'react-native';
import { Text } from '@stay/ui';
import { createPremiumStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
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
  const premiumStyles = useThemedStyles(createPremiumStyles);
  const { palette } = useTheme();

  return (
    <View style={premiumStyles.featureRow}>
      <View style={premiumStyles.featureIcon}>
        <IconComponent size={20} color={palette.colors.primary} />
      </View>
      <View style={premiumStyles.featureContent}>
        <Text style={premiumStyles.featureTitle}>{title}</Text>
        <Text style={premiumStyles.featureDescription}>{description}</Text>
      </View>
    </View>
  );
}
