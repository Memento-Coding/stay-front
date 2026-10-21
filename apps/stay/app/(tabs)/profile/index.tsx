import { View, StyleSheet, Pressable, Alert, ScrollView, Switch } from 'react-native';
import { Text, SegmentedTabs } from '@stay/ui';
import { type Palette } from '@stay/styles';
import { useThemedStyles, useTheme, type ThemeMode } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@stay/store';
import { usePreferencias } from '../../../utils/preferencias/hooks';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  User,
  Mail,
  Settings,
  Pencil,
  HelpCircle,
  ShieldCheck,
  LogOut,
  ChevronRight,
  Sparkles,
} from 'lucide-react-native';
import { UserAvatar } from '../../../components/UserAvatar';
import { AvatarOptionsModal } from '../../../components/AvatarOptionsModal';

const THEME_TABS = [
  { key: 'light', label: 'Claro' },
  { key: 'dark', label: 'Oscuro' },
  { key: 'system', label: 'Sistema' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const userData = useAuthStore((s) => s.userData ?? s.usuario);
  const logout = useAuthStore((s) => s.logout);
  const styles = useThemedStyles(createProfileStyles);
  const { palette, mode, setMode } = useTheme();
  const c = palette.colors;

  const displayName = userData?.nombre?.trim() || 'Viajero';
  const displayEmail = userData?.correo_electronico || 'usuario@stay.com';

  // Intereses reales del usuario (para la sección "Mis intereses").
  const prefsQuery = usePreferencias(userData?.id_usuario);
  const intereses = prefsQuery.data ?? [];

  // Toggle local de comunicaciones (persistencia de este flag es out-of-scope).
  const [recibirNovedades, setRecibirNovedades] = useState(true);

  // Modal de gestión de foto de perfil (tomar/elegir/eliminar).
  const [avatarModal, setAvatarModal] = useState(false);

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

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <Text style={styles.topBarTitle}>Perfil de usuario</Text>
          <View style={styles.topBarActions}>
            <Settings size={22} color={c.text.tertiary} />
            <UserAvatar
              size={36}
              backgroundColor={c.tertiary}
              foregroundColor={c.onPrimary ?? c.background}
            />
          </View>
        </View>

        {/* Tarjeta de perfil */}
        <View style={styles.profileHeader}>
          <Pressable
            style={styles.avatarRing}
            onPress={() => setAvatarModal(true)}
            accessibilityLabel="Cambiar foto de perfil"
            accessibilityRole="button"
          >
            <UserAvatar
              size={92}
              backgroundColor={c.avatarTint}
              foregroundColor={c.primary}
            />
          </Pressable>
          <Text style={styles.userName}>{displayName}</Text>
          <Text style={styles.userEmail}>{displayEmail}</Text>
          <View style={styles.roleBadge}>
            <View style={styles.roleDot} />
            <Text style={styles.roleText}>Usuario</Text>
          </View>
        </View>

        {/* Mis intereses */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Mis intereses</Text>
          <Pressable
            style={styles.linkRow}
            onPress={() => router.push('/preferencias' as never)}
          >
            <Text style={styles.link}>Editar preferencias</Text>
            <ChevronRight size={16} color={c.tertiary} />
          </Pressable>
        </View>
        <View style={styles.card}>
          {intereses.length > 0 ? (
            <>
              <View style={styles.chipsWrap}>
                {intereses.map((label) => (
                  <View key={label} style={styles.chip}>
                    <Text style={styles.chipText}>{label}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.interestsFooter}>
                <Sparkles size={14} color={c.tertiary} />
                <Text style={styles.interestsCount}>
                  {intereses.length} intereses seleccionados
                </Text>
              </View>
            </>
          ) : (
            <Text style={styles.emptyText}>
              Aún no has elegido intereses. Toca &ldquo;Editar preferencias&rdquo; para empezar.
            </Text>
          )}
        </View>

        {/* Cuenta */}
        <Text style={styles.sectionTitle}>Cuenta</Text>
        <View style={styles.card}>
          <View style={styles.accountRow}>
            <View style={styles.accountIconBox}>
              <User size={18} color={c.text.tertiary} />
            </View>
            <View style={styles.accountInfo}>
              <Text style={styles.accountLabel}>Nombre completo</Text>
              <Text style={styles.accountValue}>{displayName}</Text>
            </View>
            <Pressable hitSlop={8}>
              <Pencil size={18} color={c.text.tertiary} />
            </Pressable>
          </View>
          <View style={styles.divider} />
          <View style={styles.accountRow}>
            <View style={styles.accountIconBox}>
              <Mail size={18} color={c.text.tertiary} />
            </View>
            <View style={styles.accountInfo}>
              <Text style={styles.accountLabel}>Correo electrónico</Text>
              <Text style={styles.accountValue} numberOfLines={1}>
                {displayEmail}
              </Text>
            </View>
            <Pressable hitSlop={8}>
              <Pencil size={18} color={c.text.tertiary} />
            </Pressable>
          </View>
        </View>

        {/* Preferencias de comunicación */}
        <Text style={styles.sectionTitle}>Preferencias de comunicación</Text>
        <View style={styles.card}>
          <View style={styles.commRow}>
            <View style={styles.commTextWrap}>
              <Text style={styles.commTitle}>Recibir novedades y recomendaciones</Text>
              <Text style={styles.commSubtitle}>
                Ofertas exclusivas, destinos sugeridos y alertas de eventos.
              </Text>
            </View>
            <Switch
              value={recibirNovedades}
              onValueChange={setRecibirNovedades}
              trackColor={{ false: c.border, true: c.tertiary }}
              thumbColor={c.background}
            />
          </View>
        </View>

        {/* Apariencia (tema claro/oscuro/sistema) */}
        <Text style={styles.sectionTitle}>Apariencia</Text>
        <View style={styles.card}>
          <SegmentedTabs
            variant="filled"
            tabs={THEME_TABS}
            activeTab={mode}
            onTabPress={(k) => setMode(k as ThemeMode)}
          />
        </View>

        {/* Acciones y soporte */}
        <Text style={styles.sectionTitle}>Acciones y soporte</Text>
        <View style={styles.card}>
          <Pressable
            style={styles.actionRow}
            onPress={() => router.push('/support' as never)}
          >
            <View style={styles.actionIconBox}>
              <HelpCircle size={20} color={c.text.primary} />
            </View>
            <Text style={styles.actionLabel}>Ayuda y soporte</Text>
            <ChevronRight size={18} color={c.text.tertiary} />
          </Pressable>
          <View style={styles.divider} />
          <Pressable style={styles.actionRow}>
            <View style={styles.actionIconBox}>
              <ShieldCheck size={20} color={c.text.primary} />
            </View>
            <Text style={styles.actionLabel}>Términos y privacidad</Text>
            <ChevronRight size={18} color={c.text.tertiary} />
          </Pressable>
        </View>

        {/* Cerrar sesión */}
        <Pressable
          style={styles.logoutButton}
          onPress={handleLogout}
          accessibilityRole="button"
          accessibilityLabel="Cerrar sesión"
        >
          <View style={styles.logoutIconBox}>
            <LogOut size={20} color={c.dangerAccent} />
          </View>
          <View style={styles.accountInfo}>
            <Text style={styles.logoutText}>Cerrar sesión</Text>
            <Text style={styles.logoutSubtext}>Desconectar esta cuenta</Text>
          </View>
          <ChevronRight size={18} color={c.dangerAccent} />
        </Pressable>
      </ScrollView>

      <AvatarOptionsModal
        visible={avatarModal}
        onClose={() => setAvatarModal(false)}
        colors={{
          surface: c.surface,
          text: c.text.primary,
          textMuted: c.text.tertiary,
          rowBg: c.background,
          danger: c.dangerAccent,
          overlay: c.overlayTint,
        }}
      />
    </SafeAreaView>
  );
}

const createProfileStyles = (p: Palette) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: p.colors.background },
    scrollContent: { paddingHorizontal: 20, paddingBottom: 40, gap: 14 },

    // Top bar
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 12,
    },
    topBarTitle: {
      fontSize: 20,
      fontWeight: '800',
      color: p.colors.text.primary,
    },
    topBarActions: { flexDirection: 'row', alignItems: 'center', gap: 14 },
    topBarAvatar: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: p.colors.tertiary,
      alignItems: 'center',
      justifyContent: 'center',
    },

    // Profile header
    profileHeader: { alignItems: 'center', gap: 6, marginTop: 8, marginBottom: 8 },
    avatarRing: {
      width: 104,
      height: 104,
      borderRadius: 52,
      borderWidth: 2,
      borderColor: p.colors.secondary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatar: {
      width: 92,
      height: 92,
      borderRadius: 46,
      backgroundColor: p.colors.avatarTint,
      alignItems: 'center',
      justifyContent: 'center',
    },
    userName: {
      fontSize: 24,
      fontWeight: '800',
      color: p.colors.text.primary,
      marginTop: 6,
    },
    userEmail: { fontSize: 14, color: p.colors.text.tertiary },
    roleBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 6,
      paddingHorizontal: 12,
      paddingVertical: 5,
      borderRadius: 9999,
      backgroundColor: p.colors.roleTint,
    },
    roleDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: p.colors.tertiary,
    },
    roleText: {
      fontSize: 11,
      fontWeight: '700',
      color: p.colors.tertiary,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },

    // Sections
    sectionHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: p.colors.text.primary,
      marginTop: 10,
    },
    linkRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
    link: { fontSize: 14, fontWeight: '600', color: p.colors.tertiary },

    card: {
      backgroundColor: p.colors.cardTint,
      borderRadius: 18,
      padding: 16,
      borderWidth: 1,
      borderColor: p.colors.cardBorder,
      gap: 12,
    },

    // Intereses
    chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    chip: {
      paddingVertical: 8,
      paddingHorizontal: 14,
      borderRadius: 9999,
      backgroundColor: p.colors.menuTint,
      borderWidth: 1,
      borderColor: p.colors.menuBorder,
    },
    chipText: { fontSize: 13, color: p.colors.text.primary, fontWeight: '500' },
    interestsFooter: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    interestsCount: { fontSize: 13, color: p.colors.text.tertiary },
    emptyText: { fontSize: 14, color: p.colors.text.tertiary, lineHeight: 20 },

    // Cuenta
    accountRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    accountIconBox: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: p.colors.iconBoxTint,
      alignItems: 'center',
      justifyContent: 'center',
    },
    accountInfo: { flex: 1 },
    accountLabel: { fontSize: 12, color: p.colors.text.tertiary },
    accountValue: {
      fontSize: 15,
      fontWeight: '700',
      color: p.colors.text.primary,
      marginTop: 2,
    },
    divider: { height: 1, backgroundColor: p.colors.cardBorder },

    // Comunicación
    commRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    commTextWrap: { flex: 1 },
    commTitle: { fontSize: 15, fontWeight: '700', color: p.colors.text.primary },
    commSubtitle: {
      fontSize: 13,
      color: p.colors.text.tertiary,
      marginTop: 4,
      lineHeight: 18,
    },

    // Acciones
    actionRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    actionIconBox: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: p.colors.iconBoxTint,
      alignItems: 'center',
      justifyContent: 'center',
    },
    actionLabel: {
      flex: 1,
      fontSize: 15,
      fontWeight: '600',
      color: p.colors.text.primary,
    },

    // Logout
    logoutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginTop: 8,
      padding: 16,
      borderRadius: 18,
      backgroundColor: p.colors.dangerTint,
      borderWidth: 1,
      borderColor: p.colors.dangerBorder,
    },
    logoutIconBox: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: p.colors.dangerTint,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoutText: { fontSize: 16, fontWeight: '700', color: p.colors.dangerAccent },
    logoutSubtext: { fontSize: 12, color: p.colors.dangerAccent, opacity: 0.7, marginTop: 2 },
  });
