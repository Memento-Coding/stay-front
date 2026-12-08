import { View, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { createAuthStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { Facebook, Instagram, Twitter } from 'lucide-react-native';
import { t } from '@stay/i18n';

export default function SocialLoginRow() {
  const authStyles = useThemedStyles(createAuthStyles);
  const { palette } = useTheme();
  return (
    <View>
      <Text style={authStyles.dividerText}>{t('auth.oConectate')}</Text>
      <View style={authStyles.socialRow}>
        <Pressable
          // brand color — do not theme
          style={[authStyles.socialButton, { backgroundColor: '#1877F2' }]}
        >
          <Facebook size={24} color={palette.colors.surface} />
        </Pressable>
        <Pressable
          // brand color — do not theme
          style={[authStyles.socialButton, { backgroundColor: '#E4405F' }]}
        >
          <Instagram size={24} color={palette.colors.surface} />
        </Pressable>
        <Pressable
          // brand color — do not theme
          style={[authStyles.socialButton, { backgroundColor: '#1DA1F2' }]}
        >
          <Twitter size={24} color={palette.colors.surface} />
        </Pressable>
      </View>
    </View>
  );
}
