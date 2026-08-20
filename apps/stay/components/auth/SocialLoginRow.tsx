import { View, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { authStyles } from '@stay/styles';
import { colors } from '@stay/styles';
import { Facebook, Instagram, Twitter } from 'lucide-react-native';

export default function SocialLoginRow() {
  return (
    <View>
      <Text style={authStyles.dividerText}>Or connect</Text>
      <View style={authStyles.socialRow}>
        <Pressable
          style={[authStyles.socialButton, { backgroundColor: '#1877F2' }]}
        >
          <Facebook size={24} color={colors.surface} />
        </Pressable>
        <Pressable
          style={[authStyles.socialButton, { backgroundColor: '#E4405F' }]}
        >
          <Instagram size={24} color={colors.surface} />
        </Pressable>
        <Pressable
          style={[authStyles.socialButton, { backgroundColor: '#1DA1F2' }]}
        >
          <Twitter size={24} color={colors.surface} />
        </Pressable>
      </View>
    </View>
  );
}
