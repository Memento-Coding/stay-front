import { Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';

type CategoryChipProps = {
  label: string;
  isActive?: boolean;
  onPress?: () => void;
  /** Texto extra para el lector, p. ej. «en tus preferencias». */
  hint?: string;
};

export default function CategoryChip({ label, isActive = false, onPress, hint }: CategoryChipProps) {
  const homeStyles = useThemedStyles(createHomeStyles);
  return (
    <Pressable
      style={[homeStyles.categoryChip, isActive && homeStyles.categoryChipActive]}
      onPress={onPress}
      hitSlop={{ top: 6, bottom: 6 }}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      accessibilityLabel={`Categoría ${label}`}
      accessibilityHint={hint}
    >
      <Text style={[homeStyles.categoryChipText, isActive && { color: '#000000' }]}>
        {label.charAt(0).toUpperCase() + label.slice(1)}
      </Text>
    </Pressable>
  );
}
