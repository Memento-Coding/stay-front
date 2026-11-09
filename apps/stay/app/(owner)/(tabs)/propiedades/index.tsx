import { useMemo, useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text, FotoFondo } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  Search,
  Plus,
  Star,
  MapPin,
  Eye,
  Pencil,
  Trash2,
  BadgeCheck,
  Clock,
  CalendarRange,
  RotateCcw,
  Building2,
  ChevronDown,
} from 'lucide-react-native';
import { useDeletePropiedad } from '@stay/api';
import { OwnerHeader } from '../../../../components/owner/OwnerHeader';
import { useMisPropiedadesView } from '../../../../hooks/owner/useMisPropiedadesView';

// El propietario puede tener miles de propiedades y aquí se renderizan dentro
// de un ScrollView, así que se pintan por páginas.
const PAGINA = 10;

export default function OwnerPropiedades() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(0);
  const [pagina, setPagina] = useState(1);

  const { items, isLoading, isError, refetch } = useMisPropiedadesView();
  const eliminar = useDeletePropiedad();

  // El buscador filtra en cliente sobre las propiedades ya cargadas.
  const filtradas = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (p) =>
        p.nombre.toLowerCase().includes(q) ||
        p.direccion.toLowerCase().includes(q) ||
        p.nit.toLowerCase().includes(q),
    );
  }, [items, query]);

  const visibles = filtradas.slice(0, pagina * PAGINA);
  const hayMas = visibles.length < filtradas.length;

  // Los contadores salen de los datos reales; antes estaban quemados.
  const FILTERS = [
    `Todas (${items.length})`,
    'Con reseñas',
    'Más calificadas',
  ];

  const confirmarBorrado = (id: string, nombre: string) => {
    Alert.alert(
      'Eliminar propiedad',
      `¿Seguro que quieres eliminar «${nombre}»?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => eliminar.mutate(id),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <OwnerHeader title="Propiedades" />

        <View style={[s.sectionHeaderRow, { alignItems: 'flex-start' }]}>
          <View style={s.sectionHeaderTitle}>
            <Text style={s.displayTitle} numberOfLines={1}>Mis Propiedades</Text>
            <View style={[s.badgeSuccess, { marginTop: 8 }]}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
              <Text style={s.badgeSuccessText}>{items.length} activas</Text>
            </View>
          </View>
          <Pressable style={s.headerActionButton} onPress={() => router.push('/(owner)/propiedades/crear')}>
            <Plus size={18} color={c.secondary} />
            <Text style={s.headerActionButtonText}>Crear</Text>
          </Pressable>
        </View>

        {/* Buscador */}
        <View style={s.searchBar}>
          <Search size={18} color={c.onSurfaceVariant} />
          <TextInput
            style={s.searchInput}
            placeholder="Buscar por nombre, dirección o NIT..."
            placeholderTextColor={c.onSurfaceVariant}
            value={query}
            onChangeText={(t) => {
              setQuery(t);
              setPagina(1);
            }}
          />
        </View>

        {/* Filtros */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filterRow}>
          {FILTERS.map((f, i) => (
            <Pressable
              key={f}
              style={[s.filterChip, filter === i && s.filterChipActive]}
              onPress={() => setFilter(i)}
            >
              {i === 0 && <BadgeCheck size={14} color={filter === i ? c.onPrimary : c.onSurfaceVariant} />}
              {i === 1 && <Clock size={14} color={filter === i ? c.onPrimary : c.onSurfaceVariant} />}
              {i === 2 && <CalendarRange size={14} color={filter === i ? c.onPrimary : c.onSurfaceVariant} />}
              <Text style={filter === i ? s.filterChipTextActive : s.filterChipText}>{f}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Error de borrado */}
        {eliminar.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {eliminar.error?.message ?? 'No se pudo eliminar la propiedad.'}
            </Text>
          </View>
        ) : null}

        {/* Estados de carga / error / vacío */}
        {isLoading ? (
          <View style={s.centerBox}>
            <ActivityIndicator color={c.secondary} />
            <Text style={s.stateText}>Cargando tus propiedades...</Text>
          </View>
        ) : isError ? (
          <View style={s.centerBox}>
            <Text style={s.stateTitle}>No pudimos cargar tus propiedades</Text>
            <Text style={s.stateText}>Revisa tu conexión e inténtalo de nuevo.</Text>
            <Pressable style={s.retryButton} onPress={() => refetch()}>
              <RotateCcw size={16} color={c.secondary} />
              <Text style={s.retryText}>Reintentar</Text>
            </Pressable>
          </View>
        ) : filtradas.length === 0 ? (
          <View style={s.centerBox}>
            <Building2 size={36} color={c.onSurfaceVariant} />
            <Text style={s.stateTitle}>
              {query.trim() ? 'Sin resultados' : 'Aún no tienes propiedades'}
            </Text>
            <Text style={s.stateText}>
              {query.trim()
                ? `No encontramos propiedades para «${query.trim()}».`
                : 'Crea tu primera propiedad para empezar a publicar eventos.'}
            </Text>
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {visibles.map((p) => (
              <View key={p.id} style={s.listCard}>
                <FotoFondo
                  uri={p.imagen}
                  icono={Building2}
                  scrimVariant="bottom"
                  recyclingKey={p.id}
                  style={s.cardMedia}
                >
                  <View style={s.listImageTag}>
                    <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
                    <Text style={s.listImageTagText}>ACTIVA</Text>
                  </View>
                  <View style={[s.ratingPill, { position: 'absolute', top: 12, right: 12, backgroundColor: c.tagBg }]}>
                    <Star size={13} color={c.warning} />
                    <Text style={[s.ratingText, { color: c.onSurface }]}>
                      {p.reviews > 0 ? `${p.rating.toFixed(1)} (${p.reviews})` : 'Sin reseñas'}
                    </Text>
                  </View>
                </FotoFondo>
                <View style={s.listBody}>
                  <Text style={s.propertyTitle} numberOfLines={1}>{p.nombre}</Text>
                  <View style={s.metaRow}>
                    <MapPin size={13} color={c.onSurfaceVariant} />
                    <Text style={s.metaText} numberOfLines={1}>{p.direccion}</Text>
                  </View>
                  <Text style={s.nitText}>NIT: {p.nit}</Text>
                  <Text style={s.bodyText} numberOfLines={2}>{p.descripcion}</Text>
                  <View style={s.ctaRow}>
                    <Pressable
                      style={[s.primaryButton, { flex: 1 }]}
                      onPress={() => router.push({ pathname: '/(owner)/propiedades/[id]', params: { id: p.id } })}
                    >
                      <Eye size={16} color={c.onPrimary} />
                      <Text style={s.primaryButtonText}>Ver Detalle</Text>
                    </Pressable>
                    <Pressable
                      style={s.iconButton}
                      onPress={() => router.push({ pathname: '/(owner)/propiedades/crear', params: { id: p.id } })}
                      accessibilityLabel={`Editar ${p.nombre}`}
                    >
                      <Pencil size={16} color={c.secondary} />
                    </Pressable>
                    <Pressable
                      style={s.iconButtonDanger}
                      onPress={() => confirmarBorrado(p.id, p.nombre)}
                      disabled={eliminar.isPending}
                      accessibilityLabel={`Eliminar ${p.nombre}`}
                    >
                      <Trash2 size={16} color={c.dangerSoft} />
                    </Pressable>
                  </View>
                </View>
              </View>
            ))}

            {hayMas ? (
              <Pressable style={s.loadMoreButton} onPress={() => setPagina((p) => p + 1)}>
                <ChevronDown size={16} color={c.secondary} />
                <Text style={s.loadMoreText}>
                  Mostrar más ({filtradas.length - visibles.length} restantes)
                </Text>
              </Pressable>
            ) : null}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
