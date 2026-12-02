import { Pressable } from 'react-native';
import { memo } from 'react';
import { Text } from '@stay/ui';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { t } from '@stay/i18n';

type CategoryChipProps = {
  label: string;
  isActive?: boolean;
  onPress?: () => void;
  /** Texto extra para el lector, p. ej. «en tus preferencias». */
  hint?: string;
};

function CategoryChip({ label, isActive = false, onPress, hint }: CategoryChipProps) {
  const homeStyles = useThemedStyles(createHomeStyles);
  const { palette } = useTheme();
  return (
    <Pressable
      style={[homeStyles.categoryChip, isActive && homeStyles.categoryChipActive]}
      onPress={onPress}
      hitSlop={{ top: 6, bottom: 6 }}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      accessibilityLabel={t('comun.categoria', { nombre: label })}
      accessibilityHint={hint}
    >
      <Text
        style={[
          homeStyles.categoryChipText,
          isActive && { color: palette.colors.text.secondary },
        ]}
      >
        {label.charAt(0).toUpperCase() + label.slice(1)}
      </Text>
    </Pressable>
  );
}

export default memo(CategoryChip);
