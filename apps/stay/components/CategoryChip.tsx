import { Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  UtensilsCrossed,
  ShoppingBag,
  Wine,
  Landmark,
  TreePine,
} from 'lucide-react-native';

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
  const homeStyles = useThemedStyles(createHomeStyles);
  const { palette } = useTheme();

  return (
    <Pressable
      style={[homeStyles.categoryChip, isActive && homeStyles.categoryChipActive]}
      onPress={onPress}
    >
      {IconComponent && (
        <IconComponent
          size={16}
          color={isActive ? palette.colors.text.secondary : palette.colors.text.primary}
        />
      )}
      <Text style={homeStyles.categoryChipText}>{label}</Text>
    </Pressable>
  );
}
