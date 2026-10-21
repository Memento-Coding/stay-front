import { View, Pressable, Alert } from 'react-native';
import { Text } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { Building2, Bell } from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import { useRouter } from 'expo-router';
import { UserAvatar } from '../UserAvatar';

type Props = {
  title: string;
  eyebrow?: string;
};

export function OwnerHeader({ title, eyebrow = 'STAY PROPIETARIO' }: Props) {
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();
  const ownerStyles = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();

  const handleAvatarPress = () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Deseas cerrar tu sesión como propietario?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar sesión',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/auth/login');
          },
        },
      ],
    );
  };

  return (
    <View style={ownerStyles.header}>
      <View style={ownerStyles.headerLeft}>
        <View style={ownerStyles.headerLogoBox}>
          <Building2 size={22} color={palette.ownerColors.secondary} />
        </View>
        <View>
          <Text style={ownerStyles.headerEyebrow}>{eyebrow}</Text>
          <Text style={ownerStyles.headerTitle}>{title}</Text>
        </View>
      </View>
      <View style={ownerStyles.headerActions}>
        <Pressable accessibilityLabel="Notificaciones">
          <Bell size={22} color={palette.ownerColors.onSurfaceVariant} />
        </Pressable>
        <Pressable
          onPress={handleAvatarPress}
          accessibilityLabel="Opciones de cuenta / Cerrar sesión"
          accessibilityRole="button"
        >
          <UserAvatar
            size={40}
            backgroundColor={palette.ownerColors.primary}
            foregroundColor={palette.ownerColors.onPrimary}
          />
        </Pressable>
      </View>
    </View>
  );
}

