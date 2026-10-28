import { useMemo, useState } from 'react';
import {
  View,
  ScrollView,
  Image,
  Pressable,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text } from '@stay/ui';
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
  Zap,
  BadgeCheck,
  Clock,
  CalendarRange,
  TrendingUp,
  ChevronRight,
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

        <View style={s.sectionHeaderRow}>
          <Text style={s.displayTitle}>Mis{'\n'}Propiedades</Text>
          <View style={{ alignItems: 'flex-end', gap: 10 }}>
            <View style={s.badgeSuccess}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
              <Text style={s.badgeSuccessText}>{items.length} activas</Text>
            </View>
            <Pressable style={s.primaryButton} onPress={() => router.push('/(owner)/propiedades/crear')}>
              <Plus size={16} color={c.onPrimary} />
              <Text style={s.primaryButtonText}>Crear Propiedad</Text>
            </Pressable>
          </View>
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
          <>
            {visibles.map((p) => (
              <View key={p.id} style={s.listCard}>
                <View>
                  <Image source={{ uri: p.imagen }} style={s.listImage} />
                  {/* Decorativo: el backend no expone estado de publicación. */}
                  <View style={s.listImageTag}>
                    <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
                    <Text style={s.listImageTagText}>ACTIVA</Text>
                  </View>
                  <View style={[s.ratingPill, { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(2,15,59,0.8)' }]}>
                    <Star size={13} color={c.warning} />
                    <Text style={s.ratingText}>
                      {p.reviews > 0 ? `${p.rating.toFixed(1)} (${p.reviews})` : 'Sin reseñas'}
                    </Text>
                  </View>
                  {/* Decorativo: no hay endpoint que cuente eventos por propiedad. */}
                  <View style={[s.listImageTag, { top: undefined, bottom: 12, backgroundColor: 'rgba(2,15,59,0.7)' }]}>
                    <Zap size={14} color={c.secondary} />
                    <Text style={s.listImageTagText}>Eventos programados</Text>
                  </View>
                </View>
                <View style={s.listBody}>
                  <Text style={s.propertyTitle}>{p.nombre}</Text>
                  <View style={s.metaRow}>
                    <Text style={s.nitText}>NIT: {p.nit}</Text>
                    <MapPin size={13} color={c.onSurfaceVariant} />
                    <Text style={s.metaText}>{p.direccion}</Text>
                  </View>
                  <Text style={s.bodyText}>{p.descripcion}</Text>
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
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
