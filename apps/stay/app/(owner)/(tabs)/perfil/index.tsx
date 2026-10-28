import { View, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text, SegmentedTabs } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme, type ThemeMode } from '@stay/theme';
import { useAuthStore } from '@stay/store';
import {
  User,
  Settings,
  Building2,
  CalendarDays,
  Star,
  TrendingUp,
  FileText,
  IdCard,
  Check,
  Clock,
  Camera,
  Mail,
  Pencil,
  ChevronRight,
  LifeBuoy,
  ShieldCheck,
  LogOut,
  BadgeCheck,
  Info,
} from 'lucide-react-native';
import { UserAvatar } from '../../../../components/UserAvatar';

// Totales mostrados en el perfil (aún sin endpoint agregado propio).
// Locales a esta pantalla para no depender de los mocks compartidos.
const ownerPerfil = {
  nombre: 'Alejandro',
  rendimiento: '+18.4%',
  totalPropiedades: 8,
  nuevasEsteMes: 2,
  totalEventos: 14,
  proximos: 3,
  ratingPromedio: 4.8,
  totalResenas: 142,
};
import { AvatarOptionsModal } from '../../../../components/AvatarOptionsModal';
import { useState } from 'react';

const THEME_TABS = [
  { key: 'light', label: 'Claro' },
  { key: 'dark', label: 'Oscuro' },
  { key: 'system', label: 'Sistema' },
];

export default function OwnerPerfil() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette, mode, setMode } = useTheme();
  const c = palette.ownerColors;

  const usuario = useAuthStore((st) => st.userData ?? st.usuario);
  const logout = useAuthStore((st) => st.logout);

  const nombre = usuario?.nombre?.trim() || 'Propietario';
  const correo = usuario?.correo_electronico || 'propietario@stay.com';

  // Modal de gestión de foto de perfil (tomar/elegir/eliminar).
  const [avatarModal, setAvatarModal] = useState(false);

  const handleLogout = () => {
    Alert.alert('Cerrar sesión', '¿Deseas cerrar tu sesión como propietario?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Cerrar sesión',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/auth/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top bar */}
        <View style={s.header}>
          <View style={s.headerLeft}>
            <View style={s.headerLogoBox}>
              <Building2 size={22} color={c.secondary} />
            </View>
            <View>
              <Text style={s.headerEyebrow}>STAY PROPIETARIO</Text>
              <Text style={s.headerTitle}>Perfil</Text>
            </View>
          </View>
          <View style={s.headerActions}>
            <Settings size={22} color={c.onSurfaceVariant} />
            <UserAvatar
              size={40}
              backgroundColor={c.primary}
              foregroundColor={c.onPrimary}
            />
          </View>
        </View>

        {/* Tarjeta de perfil */}
        <View style={s.heroBanner}>
          <View style={{ alignItems: 'center', gap: 8 }}>
            <Pressable
              style={{
                width: 96,
                height: 96,
                borderRadius: 48,
                borderWidth: 2,
                borderColor: c.secondary,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => setAvatarModal(true)}
              accessibilityLabel="Cambiar foto de perfil"
              accessibilityRole="button"
            >
              <UserAvatar
                size={92}
                backgroundColor={c.surfaceContainer}
                foregroundColor={c.primary}
              />
            </Pressable>
            <Text style={[s.displayTitle, { fontSize: 24 }]}>{nombre}</Text>
            <Text style={s.subtitle}>{correo}</Text>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 4 }}>
              <View style={s.chip}>
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
                <Text style={s.chipText}>Propietario</Text>
              </View>
              <View style={s.badgeSuccess}>
                <BadgeCheck size={13} color={c.secondary} />
                <Text style={s.badgeSuccessText}>Verificado</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Resumen del negocio */}
        <View style={s.sectionHeaderRow}>
          <Text style={s.sectionTitle}>Resumen del negocio</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <TrendingUp size={14} color={c.secondary} />
            <Text style={s.link}>Métricas clave</Text>
          </View>
        </View>
        <View style={s.statRow}>
          <View style={s.statCard}>
            <Building2 size={18} color={c.secondary} />
            <Text style={s.statCardValue}>{ownerPerfil.totalPropiedades}</Text>
            <Text style={s.statCardLabel}>Total propiedades</Text>
          </View>
          <View style={s.statCard}>
            <CalendarDays size={18} color={c.secondary} />
            <Text style={s.statCardValue}>{ownerPerfil.totalEventos}</Text>
            <Text style={s.statCardLabel}>Total eventos</Text>
          </View>
          <View style={s.statCard}>
            <Star size={18} color={c.secondary} />
            <Text style={[s.statCardValue, { color: c.secondary }]}>{ownerPerfil.ratingPromedio} ★</Text>
            <Text style={s.statCardLabel}>Calificación</Text>
          </View>
        </View>

        {/* Verificación y documentos */}
        <View style={s.sectionHeaderRow}>
          <Text style={s.sectionTitle}>Verificación y Documentos</Text>
          <Text style={s.link}>1 de 2 completado</Text>
        </View>
        <View style={s.card}>
          <View style={[s.chip, { alignSelf: 'stretch', justifyContent: 'center' }]}>
            <ShieldCheck size={14} color={c.secondary} />
            <Text style={s.chipText}>Documentación comercial certificada</Text>
          </View>

          {/* NIT cargado */}
          <View style={s.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}>
                <FileText size={18} color={c.secondary} />
              </View>
              <View>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>NIT (documento)</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Check size={13} color={c.secondary} />
                  <Text style={[s.metaText, { color: c.secondary }]}>Cargado</Text>
                </View>
              </View>
            </View>
            <Pressable>
              <Text style={s.link}>Cambiar</Text>
            </Pressable>
          </View>

          <View style={s.divider} />

          {/* Cédula pendiente */}
          <View style={s.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}>
                <IdCard size={18} color={c.secondary} />
              </View>
              <View>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>Cédula del propietario</Text>
                <View style={s.badgeWarn}>
                  <Clock size={12} color={c.warning} />
                  <Text style={s.badgeWarnText}>Pendiente</Text>
                </View>
              </View>
            </View>
            <Pressable style={s.primaryButton}>
              <Camera size={14} color={c.onPrimary} />
              <Text style={s.primaryButtonText}>Subir</Text>
            </Pressable>
          </View>

          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
            <Info size={14} color={c.onSurfaceVariant} />
            <Text style={[s.metaText, { flex: 1 }]}>
              Completa tu verificación para desbloquear todas las funciones comerciales y cobros automáticos.
            </Text>
          </View>
        </View>

        {/* Cuenta */}
        <Text style={s.sectionTitle}>Cuenta</Text>
        <View style={s.card}>
          <View style={s.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}>
                <User size={18} color={c.secondary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.eyebrow}>Nombre legal</Text>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>{nombre}</Text>
              </View>
            </View>
            <Pencil size={18} color={c.onSurfaceVariant} />
          </View>
          <View style={s.divider} />
          <View style={s.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}>
                <Mail size={18} color={c.secondary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.eyebrow}>Correo comercial</Text>
                <Text style={{ color: c.onSurface, fontWeight: '700' }} numberOfLines={1}>{correo}</Text>
              </View>
            </View>
            <Pencil size={18} color={c.onSurfaceVariant} />
          </View>
        </View>

        {/* Mi negocio */}
        <Text style={s.sectionTitle}>Mi negocio</Text>
        <View style={s.card}>
          <Pressable style={s.sectionHeaderRow} onPress={() => router.push('/(owner)/(tabs)/propiedades')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}><Building2 size={18} color={c.secondary} /></View>
              <View>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>Mis propiedades</Text>
                <Text style={[s.metaText, { color: c.secondary }]}>{ownerPerfil.totalPropiedades} activas en alquiler</Text>
              </View>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
          <View style={s.divider} />
          <Pressable style={s.sectionHeaderRow} onPress={() => router.push('/(owner)/(tabs)/eventos')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}><CalendarDays size={18} color={c.secondary} /></View>
              <View>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>Mis eventos</Text>
                <Text style={[s.metaText, { color: c.secondary }]}>{ownerPerfil.totalEventos} programados</Text>
              </View>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
          <View style={s.divider} />
          <Pressable style={s.sectionHeaderRow} onPress={() => router.push('/(owner)/(tabs)/resenas')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}><Star size={18} color={c.secondary} /></View>
              <View>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>Mis calificaciones y reseñas</Text>
                <Text style={[s.metaText, { color: c.secondary }]}>{ownerPerfil.totalResenas} recibidas</Text>
              </View>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
        </View>

        {/* Apariencia */}
        <Text style={s.sectionTitle}>Apariencia</Text>
        <View style={s.card}>
          <SegmentedTabs
            variant="filled"
            tabs={THEME_TABS}
            activeTab={mode}
            onTabPress={(k) => setMode(k as ThemeMode)}
          />
        </View>

        {/* Acciones */}
        <View style={s.card}>
          <Pressable style={s.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <LifeBuoy size={18} color={c.secondary} />
              <Text style={{ color: c.onSurface, fontWeight: '600' }}>Ayuda y soporte para partners</Text>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
          <View style={s.divider} />
          <Pressable style={s.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <ShieldCheck size={18} color={c.secondary} />
              <Text style={{ color: c.onSurface, fontWeight: '600' }}>Términos y privacidad comercial</Text>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
          <View style={s.divider} />
          <Pressable style={s.sectionHeaderRow} onPress={handleLogout}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <LogOut size={18} color={c.danger} />
              <Text style={{ color: c.danger, fontWeight: '700' }}>Cerrar sesión</Text>
            </View>
            <ChevronRight size={18} color={c.danger} />
          </Pressable>
        </View>

        <Text style={[s.metaText, { textAlign: 'center', marginTop: 4 }]}>
          Stay Host Hub · Protocolo Celestial
        </Text>
      </ScrollView>

      <AvatarOptionsModal
        visible={avatarModal}
        onClose={() => setAvatarModal(false)}
        colors={{
          surface: c.surface,
          text: c.onSurface,
          textMuted: c.onSurfaceVariant,
          rowBg: c.surfaceContainerLow,
          danger: c.danger,
          overlay: c.modalOverlay,
        }}
      />
    </SafeAreaView>
  );
}
