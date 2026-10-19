import { View, StyleSheet, Pressable, Alert, ScrollView } from 'react-native';
import { Text } from '@stay/ui';
import { colors, textStyles } from '@stay/styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@stay/store';
import { useRouter } from 'expo-router';
import {
  User,
  Mail,
  Shield,
  Settings,
  Heart,
  LogOut,
  ChevronRight,
} from 'lucide-react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const userData = useAuthStore((s) => s.userData ?? s.usuario);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Estás seguro de que deseas cerrar sesión en Stay?',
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

  const displayName = userData?.nombre || 'Viajero';
  const displayEmail = userData?.correo_electronico || 'usuario@stay.com';
  const displayRole = userData?.rol || 'Viajero';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado */}
        <View style={styles.header}>
          <Text variant="heading" style={styles.headerTitle}>
            Mi Perfil
          </Text>
        </View>

        {/* Tarjeta de Usuario */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <User size={36} color={colors.primary} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{displayName}</Text>
            <View style={styles.infoRow}>
              <Mail size={14} color={colors.text.tertiary} />
              <Text style={styles.userEmail}>{displayEmail}</Text>
            </View>
            <View style={styles.roleBadge}>
              <Shield size={12} color={colors.tertiary} />
              <Text style={styles.roleText}>{displayRole}</Text>
            </View>
          </View>
        </View>

        {/* Opciones de Perfil */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cuenta y Configuración</Text>

          <Pressable
            style={styles.menuItem}
            onPress={() => router.push('/preferencias' as never)}
          >
            <View style={styles.menuIconBox}>
              <Heart size={20} color={colors.secondary} />
            </View>
            <Text style={styles.menuLabel}>Preferencias de Viaje</Text>
            <ChevronRight size={18} color={colors.text.tertiary} />
          </Pressable>

          <Pressable
            style={styles.menuItem}
            onPress={() => router.push('/support' as never)}
          >
            <View style={styles.menuIconBox}>
              <Settings size={20} color={colors.primary} />
            </View>
            <Text style={styles.menuLabel}>Soporte y Ayuda</Text>
            <ChevronRight size={18} color={colors.text.tertiary} />
          </Pressable>
        </View>

        {/* Botón Cerrar Sesión */}
        <View style={styles.logoutContainer}>
          <Pressable
            style={styles.logoutButton}
            onPress={handleLogout}
            accessibilityRole="button"
            accessibilityLabel="Cerrar sesión"
          >
            <LogOut size={20} color="#FF5A5F" />
            <Text style={styles.logoutText}>Cerrar sesión</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 18,
    padding: 18,
    marginTop: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(0, 164, 253, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 164, 253, 0.4)',
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  userEmail: {
    fontSize: 13,
    color: colors.text.tertiary,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: 'rgba(28, 248, 178, 0.12)',
  },
  roleText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.tertiary,
    textTransform: 'uppercase',
  },
  section: {
    marginTop: 28,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.tertiary,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: colors.text.primary,
  },
  logoutContainer: {
    marginTop: 36,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 15,
    borderRadius: 9999,
    backgroundColor: 'rgba(255, 90, 95, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 90, 95, 0.35)',
  },
  logoutText: {
    color: '#FF5A5F',
    fontSize: 16,
    fontWeight: '700',
  },
});
