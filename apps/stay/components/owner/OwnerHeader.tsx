import { View, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { ownerStyles, ownerColors } from '@stay/styles';
import { Building2, Bell, User } from 'lucide-react-native';

type Props = {
  title: string;
  eyebrow?: string;
};

export function OwnerHeader({ title, eyebrow = 'STAY PROPIETARIO' }: Props) {
  return (
    <View style={ownerStyles.header}>
      <View style={ownerStyles.headerLeft}>
        <View style={ownerStyles.headerLogoBox}>
          <Building2 size={22} color={ownerColors.secondary} />
        </View>
        <View>
          <Text style={ownerStyles.headerEyebrow}>{eyebrow}</Text>
          <Text style={ownerStyles.headerTitle}>{title}</Text>
        </View>
      </View>
      <View style={ownerStyles.headerActions}>
        <Pressable accessibilityLabel="Notificaciones">
          <Bell size={22} color={ownerColors.onSurfaceVariant} />
        </Pressable>
        <View style={ownerStyles.avatar}>
          <User size={20} color={ownerColors.onPrimary} />
        </View>
      </View>
    </View>
  );
}
