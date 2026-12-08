import { useMemo, useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text, FotoFondo } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  Search,
  SearchCheck,
  MessageSquareText,
  Star,
  MapPin,
  ChevronRight,
  X,
  Building2,
  PartyPopper,
  CalendarCog,
  RotateCcw,
} from 'lucide-react-native';
import { OwnerHeader } from '../../../../components/owner/OwnerHeader';
import { useOwnerDashboardView } from '../../../../hooks/owner/useOwnerDashboardView';
import { useCalificacionesDePropiedades } from '@stay/api';
import { ResenasRecibidas, type ResenaRecibida } from '../../../../components/owner/ResenasRecibidas';
import { t } from '@stay/i18n';

export default function OwnerResenas() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const [tab, setTab] = useState<'general' | 'mias'>('general');
  const [query, setQuery] = useState('');
  const [sub, setSub] = useState(0);

  const {
    propiedades,
    eventos,
    ratingPromedio,
    totalResenas,
    isLoading,
    isError,
    refetch,
  } = useOwnerDashboardView();

  // Reseñas de las propiedades que tienen alguna, de la más reciente a la más antigua.
  const conResenas = useMemo(() => propiedades.items.filter((p) => p.reviews > 0), [propiedades.items]);
  const consultas = useCalificacionesDePropiedades(conResenas.map((p) => p.id));
  const cargandoResenas = consultas.some((r) => r.isLoading);
  const errorResenas = consultas.some((r) => r.isError);
  const recibidas = useMemo<ResenaRecibida[]>(
    () =>
      consultas
        .flatMap((r, i) => (r.data ?? []).map((cal) => ({ ...cal, lugar: conResenas[i]?.nombre })))
        .sort((a, b) => (b.fecha_publicacion ?? '').localeCompare(a.fecha_publicacion ?? '')),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [consultas.map((r) => r.dataUpdatedAt).join(','), conResenas],
  );

  // Búsqueda en cliente sobre las propiedades y eventos del propietario.
  const q = query.trim().toLowerCase();

  const propsEncontradas = useMemo(() => {
    if (!q) return propiedades.items;
    return propiedades.items.filter(
      (p) =>
        p.nombre.toLowerCase().includes(q) ||
        p.direccion.toLowerCase().includes(q),
    );
  }, [propiedades.items, q]);

  const eventosEncontrados = useMemo(() => {
    if (!q) return eventos.items;
    return eventos.items.filter((e) => e.nombre.toLowerCase().includes(q));
  }, [eventos.items, q]);

  // Contadores reales; antes estaban quemados en el array.
  const SUB = [
    t('ores.todos'),
    t('ores.propiedades', { n: propsEncontradas.length }),
    t('ores.eventos', { n: eventosEncontrados.length }),
  ];

  const mostrarProps = sub === 0 || sub === 1;
  const mostrarEventos = sub === 0 || sub === 2;

  if (isLoading) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        <OwnerHeader title={t('ores.titulo')} />
        <View style={s.centerBoxFill}>
          <ActivityIndicator color={c.secondary} />
          <Text style={s.stateText}>{t('ores.cargando')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        <OwnerHeader title={t('ores.titulo')} />
        <View style={s.centerBoxFill}>
          <Text style={s.stateTitle}>{t('ores.errCargar')}</Text>
          <Text style={s.stateText}>{t('comun.revisaConexion')}</Text>
          <Pressable style={s.retryButton} onPress={refetch}>
            <RotateCcw size={16} color={c.secondary} />
            <Text style={s.retryText}>{t('comun.reintentar')}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <OwnerHeader title={t('ores.titulo')} />

        {/* Tabs principales */}
        <View style={s.ctaRow}>
          <Pressable
            style={[tab === 'general' ? s.primaryButton : s.ghostButton, { flex: 1 }]}
            onPress={() => setTab('general')}
          >
            <SearchCheck size={16} color={tab === 'general' ? c.onPrimary : c.onSurface} />
            <Text style={tab === 'general' ? s.primaryButtonText : s.ghostButtonText}>{t('ores.general')}</Text>
          </Pressable>
          <Pressable
            style={[tab === 'mias' ? s.primaryButton : s.ghostButton, { flex: 1 }]}
            onPress={() => setTab('mias')}
          >
            <MessageSquareText size={16} color={tab === 'mias' ? c.onPrimary : c.onSurface} />
            <Text style={tab === 'mias' ? s.primaryButtonText : s.ghostButtonText}>{t('ores.mias')}</Text>
          </Pressable>
        </View>

        {tab === 'general' ? (
          <>
            {/* Búsqueda rápida */}
            <View style={s.cardLow}>
              <Text style={s.eyebrow}>{t('ores.rapida')}</Text>
              <View style={s.searchBar}>
                <Search size={18} color={c.onSurfaceVariant} />
                <TextInput
                  style={s.searchInput}
                  value={query}
                  onChangeText={setQuery}
                  placeholder={t('ores.buscar')}
                  placeholderTextColor={c.onSurfaceVariant}
                />
                {query ? (
                  <Pressable onPress={() => setQuery('')} hitSlop={8} accessibilityRole="button" accessibilityLabel={t('explore.borrar')}>
                    <X size={18} color={c.onSurfaceVariant} />
                  </Pressable>
                ) : null}
              </View>
            </View>

            {/* Sub-filtros */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filterRow}>
              {SUB.map((f, i) => (
                <Pressable key={f} style={[s.filterChip, sub === i && s.filterChipActive]} onPress={() => setSub(i)}>
                  <Text style={sub === i ? s.filterChipTextActive : s.filterChipText}>{f}</Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* Propiedades encontradas */}
            {mostrarProps ? (
              <>
                <View style={s.sectionHeaderRow}>
                  <View style={[s.sectionHeaderTitle, { flexDirection: 'row', alignItems: 'center', gap: 8 }]}>
                    <Building2 size={16} color={c.secondary} />
                    <Text style={[s.eyebrow, { fontSize: 14, flexShrink: 1 }]} numberOfLines={1}>{t('ores.propsEncontradas')}</Text>
                  </View>
                  <Text style={[s.metaText, s.sectionHeaderCount]} numberOfLines={1}>
                    {propsEncontradas.length === 1
                      ? t('ores.unaCoincidencia')
                      : t('ores.coincidencias', { n: propsEncontradas.length })}
                  </Text>
                </View>

                {propsEncontradas.length === 0 ? (
                  <View style={s.centerBox}>
                    <Text style={s.stateText}>{t('ores.ningunaProp')}</Text>
                  </View>
                ) : (
                  propsEncontradas.slice(0, 5).map((prop) => (
                    <Pressable
                      key={prop.id}
                      style={[s.card, { flexDirection: 'row', gap: 12 }]}
                      onPress={() =>
                        router.push({ pathname: '/(owner)/propiedades/[id]', params: { id: prop.id } })
                      }
                    >
                      <FotoFondo
                        uri={prop.imagen}
                        icono={Building2}
                        scrim={false}
                        recyclingKey={prop.id}
                        style={s.cardMediaRow}
                      />
                      <View style={{ flex: 1, gap: 4 }}>
                        <View style={s.sectionHeaderRow}>
                          <View style={s.badgeSuccess}>
                            <Text style={s.badgeSuccessText}>{t('ores.propiedad')}</Text>
                          </View>
                          <ChevronRight size={18} color={c.onSurfaceVariant} />
                        </View>
                        <Text style={s.propertyTitle} numberOfLines={1}>{prop.nombre}</Text>
                        <View style={s.metaRow}>
                          <MapPin size={13} color={c.onSurfaceVariant} />
                          <Text style={s.metaText} numberOfLines={1}>{prop.direccion}</Text>
                        </View>
                        <View style={s.metaRow}>
                          <View style={s.chip}>
                            <Text style={s.chipText}>
                              {prop.reviews > 0
                                ? t('ores.estrellaResenas', { prom: prop.rating.toFixed(1), n: prop.reviews })
                                : t('owner.sinResenas')}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </Pressable>
                  ))
                )}
              </>
            ) : null}

            {/* Eventos asociados */}
            {mostrarEventos ? (
              <>
                <View style={s.sectionHeaderRow}>
                  <View style={[s.sectionHeaderTitle, { flexDirection: 'row', alignItems: 'center', gap: 8 }]}>
                    <PartyPopper size={16} color={c.secondary} />
                    <Text style={[s.eyebrow, { fontSize: 14, flexShrink: 1 }]} numberOfLines={1}>{t('ores.eventosAsociados')}</Text>
                  </View>
                  <Text style={[s.metaText, s.sectionHeaderCount]} numberOfLines={1}>
                    {eventosEncontrados.length === 1
                      ? t('ores.unaCoincidencia')
                      : t('ores.coincidencias', { n: eventosEncontrados.length })}
                  </Text>
                </View>

                {eventosEncontrados.length === 0 ? (
                  <View style={s.centerBox}>
                    <Text style={s.stateText}>{t('ores.ningunEvento')}</Text>
                  </View>
                ) : (
                  eventosEncontrados.slice(0, 5).map((e) => (
                    <View key={e.id} style={[s.card, { flexDirection: 'row', alignItems: 'center', gap: 14 }]}>
                      <View style={s.dateBox}>
                        <Text style={s.dateMonth}>{e.mes}</Text>
                        <Text style={s.dateDay}>{e.dia}</Text>
                      </View>
                      <View style={{ flex: 1, gap: 4 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                          <View style={s.chip}>
                            <Text style={[s.chipText, { color: c.secondary }]}>{t('evento.etiqueta')}</Text>
                          </View>
                          <Text style={s.metaText}>{e.horario}</Text>
                        </View>
                        <Text style={{ color: c.onSurface, fontSize: 16, fontWeight: '700' }}>{e.nombre}</Text>
                        <View style={s.metaRow}>
                          <Star size={13} color={c.secondary} />
                          <Text style={s.metaText}>
                            {e.reviews > 0
                              ? t('dash.deResenas', { prom: e.rating.toFixed(1), n: e.reviews })
                              : t('owner.sinResenas')}
                          </Text>
                        </View>
                      </View>
                      <Pressable
                        style={s.iconButton}
                        onPress={() =>
                          router.push({ pathname: '/(owner)/eventos/[id]', params: { id: e.id } })
                        }
                      >
                        <CalendarCog size={18} color={c.secondary} />
                      </Pressable>
                    </View>
                  ))
                )}
              </>
            ) : null}
          </>
        ) : (
          <>
            {/* Mis calificaciones: el promedio y el total son reales. */}
            <View style={s.sectionHeaderRow}>
              <Text style={s.sectionTitle}>{t('ores.recibidas')}</Text>
              <View style={s.ratingPill}>
                <Star size={14} color={c.secondary} />
                <Text style={s.ratingText}>
                  {ratingPromedio > 0
                    ? t('ores.promedio', { prom: ratingPromedio.toFixed(1) })
                    : t('comun.sinDatos')}
                </Text>
              </View>
            </View>
            <Text style={s.metaText}>
              {t('ores.resenasEn', { n: totalResenas, p: propiedades.items.length })}
            </Text>

            {/* Las mismas reseñas que ven los turistas en cada lugar. */}
            {cargandoResenas ? (
              <ActivityIndicator color={c.secondary} accessibilityLabel={t('comun.cargandoResenas')} />
            ) : errorResenas && recibidas.length === 0 ? (
              <Pressable onPress={() => consultas.forEach((r) => r.refetch())} accessibilityRole="button" style={s.reviewCard}>
                <Text style={s.reviewMeta}>{t('comun.errResenas')}</Text>
              </Pressable>
            ) : recibidas.length > 0 ? (
              <ResenasRecibidas resenas={recibidas} />
            ) : (
              <View style={s.reviewCard}>
                <Text style={s.reviewMeta}>{t('ores.sinResenas')}</Text>
              </View>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
