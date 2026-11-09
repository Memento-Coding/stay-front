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
import { reviews } from '../../../../utils/owner/mockData';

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
    'Todos',
    `Propiedades (${propsEncontradas.length})`,
    `Eventos (${eventosEncontrados.length})`,
  ];

  const mostrarProps = sub === 0 || sub === 1;
  const mostrarEventos = sub === 0 || sub === 2;

  if (isLoading) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        <OwnerHeader title="Calificaciones" />
        <View style={s.centerBoxFill}>
          <ActivityIndicator color={c.secondary} />
          <Text style={s.stateText}>Cargando tus calificaciones...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        <OwnerHeader title="Calificaciones" />
        <View style={s.centerBoxFill}>
          <Text style={s.stateTitle}>No pudimos cargar tus calificaciones</Text>
          <Text style={s.stateText}>Revisa tu conexión e inténtalo de nuevo.</Text>
          <Pressable style={s.retryButton} onPress={refetch}>
            <RotateCcw size={16} color={c.secondary} />
            <Text style={s.retryText}>Reintentar</Text>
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
        <OwnerHeader title="Calificaciones" />

        {/* Tabs principales */}
        <View style={s.ctaRow}>
          <Pressable
            style={[tab === 'general' ? s.primaryButton : s.ghostButton, { flex: 1 }]}
            onPress={() => setTab('general')}
          >
            <SearchCheck size={16} color={tab === 'general' ? c.onPrimary : c.onSurface} />
            <Text style={tab === 'general' ? s.primaryButtonText : s.ghostButtonText}>Búsqueda General</Text>
          </Pressable>
          <Pressable
            style={[tab === 'mias' ? s.primaryButton : s.ghostButton, { flex: 1 }]}
            onPress={() => setTab('mias')}
          >
            <MessageSquareText size={16} color={tab === 'mias' ? c.onPrimary : c.onSurface} />
            <Text style={tab === 'mias' ? s.primaryButtonText : s.ghostButtonText}>Mis Calificaciones</Text>
          </Pressable>
        </View>

        {tab === 'general' ? (
          <>
            {/* Búsqueda rápida */}
            <View style={s.cardLow}>
              <Text style={s.eyebrow}>Búsqueda rápida</Text>
              <View style={s.searchBar}>
                <Search size={18} color={c.onSurfaceVariant} />
                <TextInput
                  style={s.searchInput}
                  value={query}
                  onChangeText={setQuery}
                  placeholder="Buscar propiedad o evento..."
                  placeholderTextColor={c.onSurfaceVariant}
                />
                {query ? (
                  <Pressable onPress={() => setQuery('')} hitSlop={8}>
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
                    <Text style={[s.eyebrow, { fontSize: 14, flexShrink: 1 }]} numberOfLines={1}>Propiedades encontradas</Text>
                  </View>
                  <Text style={[s.metaText, s.sectionHeaderCount]} numberOfLines={1}>
                    {propsEncontradas.length === 1
                      ? '1 coincidencia'
                      : `${propsEncontradas.length} coincidencias`}
                  </Text>
                </View>

                {propsEncontradas.length === 0 ? (
                  <View style={s.centerBox}>
                    <Text style={s.stateText}>Ninguna propiedad coincide.</Text>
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
                            <Text style={s.badgeSuccessText}>PROPIEDAD</Text>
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
                                ? `★ ${prop.rating.toFixed(1)} · ${prop.reviews} reseñas`
                                : 'Sin reseñas'}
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
                    <Text style={[s.eyebrow, { fontSize: 14, flexShrink: 1 }]} numberOfLines={1}>Eventos asociados</Text>
                  </View>
                  <Text style={[s.metaText, s.sectionHeaderCount]} numberOfLines={1}>
                    {eventosEncontrados.length === 1
                      ? '1 coincidencia'
                      : `${eventosEncontrados.length} coincidencias`}
                  </Text>
                </View>

                {eventosEncontrados.length === 0 ? (
                  <View style={s.centerBox}>
                    <Text style={s.stateText}>Ningún evento coincide.</Text>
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
                            <Text style={[s.chipText, { color: c.secondary }]}>EVENTO</Text>
                          </View>
                          <Text style={s.metaText}>{e.horario}</Text>
                        </View>
                        <Text style={{ color: c.onSurface, fontSize: 16, fontWeight: '700' }}>{e.nombre}</Text>
                        <View style={s.metaRow}>
                          <Star size={13} color={c.secondary} />
                          <Text style={s.metaText}>
                            {e.reviews > 0
                              ? `${e.rating.toFixed(1)} de ${e.reviews} reseñas`
                              : 'Sin reseñas'}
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
              <Text style={s.sectionTitle}>Reseñas recibidas</Text>
              <View style={s.ratingPill}>
                <Star size={14} color={c.secondary} />
                <Text style={s.ratingText}>
                  {ratingPromedio > 0
                    ? `${ratingPromedio.toFixed(1)} promedio`
                    : 'Sin datos'}
                </Text>
              </View>
            </View>
            <Text style={s.metaText}>
              {totalResenas} reseñas en {propiedades.items.length} propiedades
            </Text>

            {/*
              Las reseñas individuales son datos de ejemplo. El backend no
              expone ningún listado de calificaciones: `GET /calificacion`
              responde 400 y no existe `GET /propiedad-calificacion/{id}`.
              Cuando el backend lo exponga, sustituir este bloque por la
              consulta real.
            */}
            {reviews.map((r) => (
              <View key={r.id} style={s.reviewCard}>
                <View style={s.reviewHeader}>
                  <View style={s.reviewUser}>
                    <View style={s.reviewAvatar}>
                      <Text style={s.reviewAvatarText}>{r.iniciales}</Text>
                    </View>
                    <View>
                      <Text style={s.reviewName}>{r.nombre}</Text>
                      <Text style={s.reviewMeta}>{r.hace}</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Text style={{ color: c.secondary, fontSize: 15, fontWeight: '700' }}>{r.rating.toFixed(1)}</Text>
                    <Star size={15} color={c.secondary} />
                  </View>
                </View>
                <Text style={s.reviewQuote}>&ldquo;{r.comentario}&rdquo;</Text>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
