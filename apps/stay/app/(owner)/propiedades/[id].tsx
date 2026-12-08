import { View, ScrollView, Pressable, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Text, FotoFondo } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  ArrowLeft,
  Star,
  Calendar,
  ChevronRight,
  MapPin,
  Building2,
  MessageSquareText,
  CalendarPlus,
  Pencil,
  Trash2,
  RotateCcw,
} from 'lucide-react-native';
import { useDeletePropiedad } from '@stay/api';
import { useOwnerPropiedadView } from '../../../hooks/owner/useMisPropiedadesView';
import { useMisEventosView } from '../../../hooks/owner/useMisEventosView';
import { CargandoOverlay } from '../../../components/owner/CargandoOverlay';
import { ResenasRecibidas } from '../../../components/owner/ResenasRecibidas';
import { useResenasPropiedad } from '../../../hooks/useCalificar';
import { t } from '@stay/i18n';

export default function DetallePropiedad() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const { id } = useLocalSearchParams<{ id: string }>();
  const resenas = useResenasPropiedad(id);

  const { propiedad: p, isLoading, isError, refetch } = useOwnerPropiedadView(id);
  const eliminar = useDeletePropiedad();
  const misEventos = useMisEventosView();
  // `null` si el backend aún no informa la relación propiedad-evento.
  const informaRelacion = misEventos.items.some((ev) => ev.propiedades !== null);
  const eventosAqui = misEventos.items.filter((ev) =>
    ev.propiedades?.some((prop) => prop.id === id),
  );

  const header = (
    <View style={[s.header, { paddingHorizontal: 20 }]}>
      <View style={s.headerLeft}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={t('comun.volver')}
        >
          <ArrowLeft size={24} color={c.onSurface} />
        </Pressable>
        <Text style={[s.headerTitle, { fontSize: 18 }]}>{t('opd.titulo')}</Text>
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        {header}
        <View style={s.centerBox}>
          <ActivityIndicator color={c.secondary} />
          <Text style={s.stateText}>{t('opd.cargando')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Sin fallback silencioso: antes un id inválido mostraba otra propiedad.
  if (isError || !p) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        {header}
        <View style={s.centerBox}>
          <Text style={s.stateTitle}>{t('opd.noDisponible')}</Text>
          <Text style={s.stateText}>
            {isError
              ? t('opd.errCargar')
              : t('opd.noEncontrada')}
          </Text>
          <Pressable style={s.retryButton} onPress={() => refetch()}>
            <RotateCcw size={16} color={c.secondary} />
            <Text style={s.retryText}>{t('comun.reintentar')}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const confirmarBorrado = () => {
    Alert.alert(
      t('oprop.eliminarTitulo'),
      t('comun.seguroEliminar', { nombre: p.nombre }),
      [
        { text: t('comun.cancelar'), style: 'cancel' },
        {
          text: t('comun.eliminar'),
          style: 'destructive',
          onPress: () =>
            eliminar.mutate(p.id, { onSuccess: () => router.back() }),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      {header}

      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hero. Antes llevaba los badges "Activa y Verificada" y "1/1" fotos,
            pero eran decorativos: el backend no guarda estado de verificación
            y solo admite una `foto`. Se quitaron para no mostrar datos falsos. */}
        <View style={s.detailHero}>
          <FotoFondo uri={p.imagen} icono={Building2} style={s.detailHeroImage} scrimVariant="full" />
        </View>

        {/* Info */}
        <View style={{ gap: 10 }}>
          <Text style={s.displayTitle}>{p.nombre}</Text>
          <View style={s.metaRow}>
            <Text style={{ color: c.onSurface, fontWeight: '600' }}>NIT: {p.nit}</Text>
            <Text style={{ color: c.onSurfaceVariant }}>•</Text>
            <Star size={14} color={c.secondary} />
            <Text style={s.ratingText}>
              {p.reviews > 0
                ? t('opd.conResenas', { prom: p.rating.toFixed(1), n: p.reviews })
                : t('owner.sinResenas')}
            </Text>
          </View>
          <View style={s.metaRow}>
            <MapPin size={14} color={c.secondary} />
            <Text style={[s.metaText, { color: c.secondary }]}>{p.direccion}</Text>
          </View>
          <Text style={s.bodyText}>{p.descripcion}</Text>
        </View>

        {/* Stats reales: calificación y número de reseñas. */}
        <View style={s.statRow}>
          <View style={s.statCard}>
            <Star size={18} color={c.secondary} />
            <Text style={s.statCardValue}>{p.reviews > 0 ? p.rating.toFixed(1) : '—'}</Text>
            <Text style={s.statCardLabel}>{t('operfil.calificacion')}</Text>
          </View>
          <View style={s.statCard}>
            <MessageSquareText size={18} color={c.secondary} />
            <Text style={s.statCardValue}>{p.reviews}</Text>
            <Text style={s.statCardLabel}>{t('lugar.resenas')}</Text>
          </View>
        </View>

        {eliminar.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {eliminar.error?.message ?? t('oprop.errEliminar')}
            </Text>
          </View>
        ) : null}

        {/* CTAs */}
        <Pressable
          style={s.primaryButton}
          onPress={() => router.push({ pathname: '/(owner)/eventos/crear', params: { id_propiedad: p.id } })}
        >
          <CalendarPlus size={18} color={c.onPrimary} />
          <Text style={s.primaryButtonText}>{t('opd.crearEvento')}</Text>
        </Pressable>
        <View style={s.ctaRow}>
          <Pressable style={[s.ghostButton, { flex: 1 }]} onPress={() => router.push({ pathname: '/(owner)/propiedades/crear', params: { id: p.id } })}>
            <Pencil size={16} color={c.onSurface} />
            <Text style={s.ghostButtonText}>{t('comun.editar')}</Text>
          </Pressable>
          <Pressable
            style={[s.dangerButton, { flex: 1 }]}
            onPress={confirmarBorrado}
            disabled={eliminar.isPending}
          >
            <Trash2 size={16} color={c.onSurface} />
            <Text style={s.dangerButtonText}>{t('comun.eliminar')}</Text>
          </Pressable>
        </View>

        {/* Eventos de esta propiedad (vía GET /eventos/propietario/{id}). */}
        {informaRelacion ? (
          <View style={{ gap: 10 }}>
            <View style={s.sectionHeaderRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Calendar size={18} color={c.secondary} />
                <Text style={s.sectionTitle}>{t('opd.eventos')}</Text>
              </View>
              <Text style={[s.metaText, s.sectionHeaderCount]}>{eventosAqui.length}</Text>
            </View>
            {eventosAqui.length === 0 ? (
              <View style={s.reviewCard}>
                <Text style={s.reviewMeta}>{t('opd.sinEventos')}</Text>
              </View>
            ) : (
              eventosAqui.map((ev) => (
                <Pressable
                  key={ev.id}
                  style={[s.card, s.eventRow]}
                  onPress={() => router.push(`/(owner)/eventos/${ev.id}` as never)}
                  accessibilityRole="button"
                  accessibilityLabel={`${ev.nombre}, ${ev.fecha}`}
                >
                  <View style={s.dateBox}>
                    <Text style={s.dateMonth}>{ev.mes}</Text>
                    <Text style={s.dateDay}>{ev.dia}</Text>
                  </View>
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={s.propertyTitle} numberOfLines={2}>{ev.nombre}</Text>
                    <Text style={s.metaText}>{ev.horario}</Text>
                  </View>
                  <ChevronRight size={18} color={c.onSurfaceVariant} />
                </Pressable>
              ))
            )}
          </View>
        ) : null}

        {/* Reseñas */}
        <View style={s.sectionHeaderRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Star size={18} color={c.secondary} />
            <Text style={s.sectionTitle}>{t('opd.calificaciones')}</Text>
          </View>
          <Text style={[s.ratingText, { color: c.secondary }]}>
            {p.reviews > 0 ? t('opd.promedio', { prom: p.rating.toFixed(1) }) : t('comun.sinDatos')}
          </Text>
        </View>

        {/* Las mismas reseñas que ven los turistas en la ficha del lugar. */}
        {resenas.isLoading ? (
          <ActivityIndicator color={c.secondary} accessibilityLabel={t('comun.cargandoResenas')} />
        ) : resenas.isError ? (
          <Pressable onPress={() => resenas.refetch()} accessibilityRole="button" style={s.reviewCard}>
            <Text style={s.reviewMeta}>{t('comun.errResenas')}</Text>
          </Pressable>
        ) : resenas.resenas.length > 0 ? (
          <ResenasRecibidas resenas={resenas.resenas} />
        ) : (
          <View style={s.reviewCard}>
            <Text style={s.reviewMeta}>{t('opd.sinResenas')}</Text>
          </View>
        )}
      </ScrollView>

      <CargandoOverlay visible={eliminar.isPending} mensaje={t('opd.eliminando')} />
    </SafeAreaView>
  );
}
