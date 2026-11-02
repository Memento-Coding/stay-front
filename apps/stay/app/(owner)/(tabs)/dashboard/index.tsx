import { View, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  Building2,
  CalendarPlus,
  CalendarClock,
  Star,
  ChevronRight,
  Calendar,
  Clock,
  RotateCcw,
} from 'lucide-react-native';
import { OwnerHeader } from '../../../../components/owner/OwnerHeader';
import FilaEditorial from '../../../../components/FilaEditorial';
import { useOwnerDashboardView } from '../../../../hooks/owner/useOwnerDashboardView';

export default function OwnerDashboard() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const {
    nombre,
    propiedades,
    totalPropiedades,
    totalEventos,
    totalResenas,
    ratingPromedio,
    proximos,
    proximosEstaSemana,
    isLoading,
    isError,
    refetch,
  } = useOwnerDashboardView();

  if (isLoading) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        <OwnerHeader title="Dashboard" />
        <View style={s.centerBoxFill}>
          <ActivityIndicator color={c.secondary} />
          <Text style={s.stateText}>Cargando tu panel...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        <OwnerHeader title="Dashboard" />
        <View style={s.centerBoxFill}>
          <Text style={s.stateTitle}>No pudimos cargar tu panel</Text>
          <Text style={s.stateText}>Revisa tu conexión e inténtalo de nuevo.</Text>
          <Pressable style={s.retryButton} onPress={refetch}>
            <RotateCcw size={16} color={c.secondary} />
            <Text style={s.retryText}>Reintentar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const destacadas = propiedades.items.slice(0, 2);

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <OwnerHeader title="Dashboard" />

        {/* Hero. El porcentaje de rendimiento es decorativo: el backend no
            expone métricas comparativas. */}
        <View style={s.heroBanner}>
          <View style={s.badgeSuccess}>
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
            <Text style={s.badgeSuccessText}>PANEL DE CONTROL</Text>
          </View>
          <Text style={s.displayTitle}>¡Hola de nuevo, {nombre}!</Text>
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
                <Text style={s.badgeSuccessText}>Activas</Text>
              </View>
            </View>
            <Text style={s.metricLabel}>Total Propiedades</Text>
            <Text style={s.metricValue}>{totalPropiedades}</Text>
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
            <Text style={s.metricValue}>{totalEventos}</Text>
          </View>

          <View style={s.metricCard}>
            <View style={s.metricTopRow}>
              <View style={s.metricIconBox}>
                <CalendarClock size={18} color={c.secondary} />
              </View>
              <Text style={[s.link, { fontSize: 12 }]}>Pronto</Text>
            </View>
            <Text style={s.metricLabel}>Próximos</Text>
            <Text style={s.metricValue}>{proximosEstaSemana}</Text>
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
              {ratingPromedio > 0 ? ratingPromedio.toFixed(1) : '—'}{' '}
              <Text style={s.metricLabel}>/ 5.0</Text>
            </Text>
            <Text style={s.metricLabel}>{totalResenas} reseñas totales</Text>
          </View>
        </View>

        {/* Próximos eventos */}
        <View style={s.sectionHeaderRow}>
          <View style={[s.sectionHeaderTitle, { flexDirection: 'row', alignItems: 'center', gap: 8 }]}>
            <Text style={s.sectionTitle} numberOfLines={1}>Próximos Eventos</Text>
            <View style={s.chip}>
              <Text style={s.chipText}>{proximos.length}</Text>
            </View>
          </View>
          <Pressable style={s.sectionHeaderAction} onPress={() => router.push('/(owner)/(tabs)/eventos')}>
            <Text style={s.link}>Ver todos</Text>
            <ChevronRight size={16} color={c.secondary} />
          </Pressable>
        </View>

        {proximos.length === 0 ? (
          <View style={s.centerBox}>
            <CalendarClock size={32} color={c.onSurfaceVariant} />
            <Text style={s.stateText}>No tienes eventos próximos.</Text>
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {proximos.slice(0, 3).map((e) => (
              <Pressable
                key={e.id}
                style={s.card}
                onPress={() => router.push({ pathname: '/(owner)/eventos/[id]', params: { id: e.id } })}
              >
                <View style={s.sectionHeaderRow}>
                  {/* Categoría y estado son decorativos: no existen en el backend. */}
                  <Text style={s.eyebrow}>EVENTO</Text>
                <View style={s.badgeSuccess}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
                  <Text style={s.badgeSuccessText}>Programado</Text>
                </View>
              </View>
              <Text style={s.propertyTitle}>{e.nombre}</Text>
              <View style={{ flexDirection: 'row', gap: 20 }}>
                <View style={{ flex: 1, flexDirection: 'row', gap: 8 }}>
                  <Calendar size={16} color={c.onSurfaceVariant} />
                  <View>
                    <Text style={s.metaText}>Fecha</Text>
                    <Text style={{ color: c.onSurface, fontSize: 13, fontWeight: '600' }}>{e.fecha}</Text>
                  </View>
                </View>
                <View style={{ flex: 1, flexDirection: 'row', gap: 8 }}>
                  <Clock size={16} color={c.onSurfaceVariant} />
                  <View>
                    <Text style={s.metaText}>Horario</Text>
                    <Text style={{ color: c.onSurface, fontSize: 13, fontWeight: '600' }}>{e.horario}</Text>
                  </View>
                </View>
              </View>
              <View style={s.sectionHeaderRow}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Star size={16} color={c.secondary} />
                  <Text style={s.metaText}>
                    {e.reviews > 0
                      ? `${e.rating.toFixed(1)} de ${e.reviews} reseñas`
                      : 'Aún sin reseñas'}
                  </Text>
                </View>
              </View>
            </Pressable>
            ))}
          </View>
        )}

        {/* Mis propiedades principales */}
        <View style={s.sectionHeaderRow}>
          <Text style={[s.sectionTitle, s.sectionHeaderTitle]} numberOfLines={2}>Mis Propiedades Principales</Text>
          <Pressable style={s.sectionHeaderAction} onPress={() => router.push('/(owner)/(tabs)/propiedades')}>
            <Text style={s.link}>Ver todas</Text>
            <ChevronRight size={16} color={c.secondary} />
          </Pressable>
        </View>

        {destacadas.length === 0 ? (
          <View style={s.centerBox}>
            <Building2 size={32} color={c.onSurfaceVariant} />
            <Text style={s.stateText}>Aún no tienes propiedades publicadas.</Text>
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {destacadas.map((p) => (
              <FilaEditorial
                key={p.id}
                titulo={p.nombre}
                subtitulo={p.direccion}
                foto={p.imagen}
                rating={p.rating}
                reviews={p.reviews}
                icono={Building2}
                recyclingKey={p.id}
                onPress={() => router.push({ pathname: '/(owner)/propiedades/[id]', params: { id: p.id } })}
                accessibilityHint="Abre el detalle de la propiedad."
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
