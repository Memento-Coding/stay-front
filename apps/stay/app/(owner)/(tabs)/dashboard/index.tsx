import { View, ScrollView, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text, SegmentedTabs } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme, type ThemeMode } from '@stay/theme';
import {
  Building2,
  CalendarPlus,
  CalendarClock,
  Star,
  TrendingUp,
  MapPin,
  Eye,
  Pencil,
  ChevronRight,
  Zap,
  Flame,
  BadgeCheck,
  MoreVertical,
  Calendar,
  Users,
} from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import { OwnerHeader } from '../../../../components/owner/OwnerHeader';
import { ownerPerfil, propiedades, proximosEventos } from '../../../../utils/owner/mockData';

const THEME_TABS = [
  { key: 'light', label: 'Claro' },
  { key: 'dark', label: 'Oscuro' },
  { key: 'system', label: 'Sistema' },
];

export default function OwnerDashboard() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette, mode, setMode } = useTheme();
  const c = palette.ownerColors;

  // Nombre real del propietario autenticado.
  const usuario = useAuthStore((st) => st.userData ?? st.usuario);
  const nombrePropietario = usuario?.nombre?.trim();
  const saludo = nombrePropietario
    ? `¡Hola de nuevo, ${nombrePropietario}!`
    : '¡Hola de nuevo!';

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <OwnerHeader title="Dashboard" />

        {/* Hero */}
        <View style={s.heroBanner}>
          <View style={s.badgeSuccess}>
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
            <Text style={s.badgeSuccessText}>PANEL DE CONTROL</Text>
          </View>
          <Text style={[s.displayTitle, { fontSize: 26 }]}>{saludo}</Text>
        </View>

        {/* CTAs */}
        <View style={s.ctaRow}>
          <Pressable style={[s.primaryButton, { flex: 1 }]} onPress={() => router.push('/(owner)/propiedades/crear')}>
            <Building2 size={18} color={c.onPrimary} />
            <Text style={s.primaryButtonText}>Nueva Propiedad</Text>
          </Pressable>
          <Pressable style={[s.ghostButton, { flex: 1 }]} onPress={() => router.push('/(owner)/eventos/crear')}>
            <CalendarPlus size={18} color={c.secondary} />
            <Text style={[s.ghostButtonText, { color: c.secondary }]}>Nuevo Evento</Text>
          </Pressable>
        </View>

        {/* Métricas */}
        <View style={s.metricGrid}>
          <View style={s.metricCard}>
            <View style={s.metricTopRow}>
              <View style={s.metricIconBox}>
                <Building2 size={18} color={c.secondary} />
              </View>
              <View style={s.badgeSuccess}>
                <Text style={s.badgeSuccessText}>+{ownerPerfil.nuevasEsteMes} este mes</Text>
              </View>
            </View>
            <Text style={s.metricLabel}>Total Propiedades</Text>
            <Text style={s.metricValue}>{ownerPerfil.totalPropiedades}</Text>
          </View>

          <View style={s.metricCard}>
            <View style={s.metricTopRow}>
              <View style={s.metricIconBox}>
                <CalendarPlus size={18} color={c.secondary} />
              </View>
              <View style={s.badgeSuccess}>
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
                <Text style={s.badgeSuccessText}>Activo</Text>
              </View>
            </View>
            <Text style={s.metricLabel}>Total Eventos</Text>
            <Text style={s.metricValue}>{ownerPerfil.totalEventos}</Text>
          </View>

          <View style={s.metricCard}>
            <View style={s.metricTopRow}>
              <View style={s.metricIconBox}>
                <CalendarClock size={18} color={c.secondary} />
              </View>
              <Text style={[s.link, { fontSize: 12 }]}>Pronto</Text>
            </View>
            <Text style={s.metricLabel}>Próximos</Text>
            <Text style={s.metricValue}>{ownerPerfil.proximos}</Text>
            <Text style={s.metricLabel}>esta semana</Text>
          </View>

          <View style={s.metricCard}>
            <View style={s.metricTopRow}>
              <View style={s.metricIconBox}>
                <Star size={18} color={c.secondary} />
              </View>
              <View style={{ flexDirection: 'row', gap: 2 }}>
                {[0, 1, 2].map((i) => (
                  <Star key={i} size={14} color={c.secondary} />
                ))}
              </View>
            </View>
            <Text style={s.metricValue}>
              {ownerPerfil.ratingPromedio} <Text style={s.metricLabel}>/ 5.0</Text>
            </Text>
            <Text style={s.metricLabel}>{ownerPerfil.totalResenas} reseñas totales</Text>
          </View>
        </View>

        {/* Próximos eventos */}
        <View style={s.sectionHeaderRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={s.sectionTitle}>Próximos Eventos</Text>
            <View style={s.chip}>
              <Text style={s.chipText}>{proximosEventos.length}</Text>
            </View>
          </View>
          <Pressable style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }} onPress={() => router.push('/(owner)/(tabs)/eventos')}>
            <Text style={s.link}>Ver todos</Text>
            <ChevronRight size={16} color={c.secondary} />
          </Pressable>
        </View>

        {proximosEventos.map((e) => (
          <Pressable
            key={e.id}
            style={s.card}
            onPress={() => router.push({ pathname: '/(owner)/eventos/[id]', params: { id: e.id } })}
          >
            <View style={s.sectionHeaderRow}>
              <Text style={s.eyebrow}>{e.categoria}</Text>
              <View style={e.estado === 'Confirmado' ? s.badgeSuccess : s.chip}>
                {e.estado === 'Confirmado' && (
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
                )}
                <Text style={e.estado === 'Confirmado' ? s.badgeSuccessText : s.chipText}>{e.estado}</Text>
              </View>
            </View>
            <Text style={s.propertyTitle}>{e.nombre}</Text>
            <View style={{ flexDirection: 'row', gap: 20 }}>
              <View style={{ flex: 1, flexDirection: 'row', gap: 8 }}>
                <Calendar size={16} color={c.onSurfaceVariant} />
                <View>
                  <Text style={s.metaText}>Fecha & Hora</Text>
                  <Text style={{ color: c.onSurface, fontSize: 13, fontWeight: '600' }}>{e.fecha}</Text>
                </View>
              </View>
              <View style={{ flex: 1, flexDirection: 'row', gap: 8 }}>
                <MapPin size={16} color={c.onSurfaceVariant} />
                <View>
                  <Text style={s.metaText}>Propiedad</Text>
                  <Text style={{ color: c.onSurface, fontSize: 13, fontWeight: '600' }}>{e.propiedad}</Text>
                </View>
              </View>
            </View>
            <View style={s.sectionHeaderRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                {e.asistentes ? (
                  <>
                    <Users size={16} color={c.secondary} />
                    <Text style={s.metaText}>{e.asistentes} Asistentes confirmados</Text>
                  </>
                ) : (
                  <>
                    <CalendarClock size={16} color={c.onSurfaceVariant} />
                    <Text style={s.metaText}>Aprobación de aforo pendiente</Text>
                  </>
                )}
              </View>
              <MoreVertical size={18} color={c.onSurfaceVariant} />
            </View>
          </Pressable>
        ))}

        {/* Mis propiedades principales */}
        <View style={s.sectionHeaderRow}>
          <Text style={s.sectionTitle}>Mis Propiedades Principales</Text>
          <Pressable style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }} onPress={() => router.push('/(owner)/(tabs)/propiedades')}>
            <Text style={s.link}>Ver todas</Text>
            <ChevronRight size={16} color={c.secondary} />
          </Pressable>
        </View>

        {propiedades.slice(0, 2).map((p) => (
          <View key={p.id} style={s.listCard}>
            <View>
              <Image source={{ uri: p.imagen }} style={s.listImage} />
              {(p.destacada || p.altaDemanda) && (
                <View style={s.listImageTag}>
                  {p.destacada ? (
                    <BadgeCheck size={14} color={c.secondary} />
                  ) : (
                    <Flame size={14} color={c.secondary} />
                  )}
                  <Text style={s.listImageTagText}>{p.destacada ? 'Destacada' : 'Alta Demanda'}</Text>
                </View>
              )}
              <View style={[s.listImageTag, { left: undefined, right: 12, backgroundColor: c.tagBgAccent }]}>
                <Zap size={14} color={c.secondary} />
                <Text style={s.listImageTagText}>{p.eventosProgramados} eventos activos</Text>
              </View>
            </View>
            <View style={s.listBody}>
              <View style={s.sectionHeaderRow}>
                <Text style={s.propertyTitle}>{p.nombre}</Text>
                <View style={s.ratingPill}>
                  <Star size={13} color={c.secondary} />
                  <Text style={s.ratingText}>{p.rating} ({p.reviews})</Text>
                </View>
              </View>
              <View style={s.metaRow}>
                <MapPin size={14} color={c.onSurfaceVariant} />
                <Text style={s.metaText}>{p.direccion}</Text>
              </View>
              <View style={s.ctaRow}>
                <Pressable
                  style={[s.ghostButton, { flex: 1 }]}
                  onPress={() => router.push({ pathname: '/(owner)/propiedades/[id]', params: { id: p.id } })}
                >
                  <Eye size={16} color={c.onSurface} />
                  <Text style={s.ghostButtonText}>Ver detalles</Text>
                </Pressable>
                <Pressable style={[s.ghostButton, { flex: 1 }]} onPress={() => router.push('/(owner)/propiedades/crear')}>
                  <Pencil size={16} color={c.onSurface} />
                  <Text style={s.ghostButtonText}>Editar</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))}
        {/* Apariencia */}
        <View style={s.card}>
          <Text style={s.sectionTitle}>Apariencia</Text>
          <SegmentedTabs
            variant="filled"
            tabs={THEME_TABS}
            activeTab={mode}
            onTabPress={(k) => setMode(k as ThemeMode)}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
