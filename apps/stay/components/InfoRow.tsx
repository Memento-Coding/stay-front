import { View } from 'react-native';
import { Text } from '@stay/ui';
import { createPlaceDetailStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  Clock,
  Phone,
  PartyPopper,
  Info,
} from 'lucide-react-native';

type InfoRowProps = {
  icon: string;
  label: string;
  value: string;
};

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Clock,
  Phone,
  PartyPopper,
  Info,
};

export default function InfoRow({ icon, label, value }: InfoRowProps) {
  const IconComponent = ICON_MAP[icon] || Info;
  const placeDetailStyles = useThemedStyles(createPlaceDetailStyles);
  const { palette } = useTheme();

  return (
    <View style={placeDetailStyles.infoRow}>
      <View style={placeDetailStyles.infoRowIcon}>
        <IconComponent size={18} color={palette.colors.primary} />
      </View>
      <View style={placeDetailStyles.infoRowContent}>
        <Text style={placeDetailStyles.infoRowLabel}>{label}</Text>
        <Text style={placeDetailStyles.infoRowValue}>{value}</Text>
      </View>
    </View>
  );
}
