import { Pressable, Image, ActivityIndicator, ImageSourcePropType } from 'react-native';
import { createButtonStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';
import { t } from '@stay/i18n';

type Props = {
  icon: ImageSourcePropType;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export function GoogleButton({ icon, onPress, loading = false, disabled = false }: Props) {
  const buttonStyles = useThemedStyles(createButtonStyles);
  const isDisabled = disabled || loading;

  return (
    <Pressable
      style={[buttonStyles.google, isDisabled && { opacity: 0.6 }]}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={t('auth.continuarGoogle')}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
    >
      {loading ? (
        <ActivityIndicator />
      ) : (
        <Image source={icon} style={{ width: 56, height: 56 }} resizeMode="contain" />
      )}
    </Pressable>
  );
}
