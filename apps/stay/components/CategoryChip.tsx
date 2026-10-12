import { Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { homeStyles } from '@stay/styles';
import {
  UtensilsCrossed,
  ShoppingBag,
  Wine,
  Landmark,
  TreePine,
} from 'lucide-react-native';
import { colors } from '@stay/styles';

type CategoryChipProps = {
  label: string;
  icon: string;
  isActive?: boolean;
  onPress?: () => void;
};

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  UtensilsCrossed,
  ShoppingBag,
  Wine,
  Landmark,
  TreePine,
};

export default function CategoryChip({ label, icon, isActive = false, onPress }: CategoryChipProps) {
  const IconComponent = ICON_MAP[icon];

  return (
    <Pressable
      style={[homeStyles.categoryChip, isActive && homeStyles.categoryChipActive]}
      onPress={onPress}
    >
      {IconComponent && (
        <IconComponent
          size={16}
          color={isActive ? colors.text.secondary : colors.text.primary}
        />
      )}
      <Text style={homeStyles.categoryChipText}>{label}</Text>
    </Pressable>
  );
}
