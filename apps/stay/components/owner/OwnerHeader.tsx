import { View, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { Bell } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { UserAvatar } from '../UserAvatar';

type Props = {
  title: string;
};

export function OwnerHeader({ title }: Props) {
  const router = useRouter();
  const ownerStyles = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();

  // El avatar lleva al Perfil (consistente con el panel de usuario); el cierre
  // de sesión vive dentro de la pantalla de Perfil, no en un toque del avatar.
  const irAlPerfil = () => router.push('/(owner)/(tabs)/perfil');

  return (
    <View style={ownerStyles.header}>
      <View style={ownerStyles.headerLeft}>
        <View>
          <Text style={ownerStyles.headerTitle}>{title}</Text>
        </View>
      </View>
      <View style={ownerStyles.headerActions}>
        <Pressable accessibilityLabel="Notificaciones">
          <Bell size={22} color={palette.ownerColors.onSurfaceVariant} />
        </Pressable>
        <Pressable
          onPress={irAlPerfil}
          accessibilityLabel="Mi perfil"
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

