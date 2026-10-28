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
  Calendar,
  Clock,
  Ticket,
  PartyPopper,
  SlidersHorizontal,
  Pencil,
  Trash2,
  ArrowRight,
  RotateCcw,
} from 'lucide-react-native';
import { useDeleteEvento } from '@stay/api';
import { OwnerHeader } from '../../../../components/owner/OwnerHeader';
import { useMisEventosView } from '../../../../hooks/owner/useMisEventosView';

// El backend no expone imagen de evento; se usa una de apoyo para la tarjeta.
const EVENT_IMAGE = 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80';

export default function OwnerEventos() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(0);

  const { items, isLoading, isError, refetch } = useMisEventosView();
  const eliminar = useDeleteEvento();

  const filtradas = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (e) =>
        e.nombre.toLowerCase().includes(q) || e.fecha.toLowerCase().includes(q),
    );
  }, [items, query]);

  // Contadores derivados de los datos reales; antes estaban quemados.
  const FILTERS = [`Todos (${items.length})`, 'Próximos', 'Pasados'];

  const confirmarBorrado = (id: string, nombre: string) => {
    Alert.alert('Eliminar evento', `¿Seguro que quieres eliminar «${nombre}»?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => eliminar.mutate(id),
      },
    ]);
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <OwnerHeader title="Eventos" />

        <View style={{ gap: 6 }}>
          <View style={s.badgeSuccess}>
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
            <Text style={s.badgeSuccessText}>AGENDA ACTIVA</Text>
          </View>
          <View style={s.sectionHeaderRow}>
            <Text style={s.displayTitle}>Mis Eventos</Text>
            <View style={s.chip}>
              <Ticket size={16} color={c.secondary} />
              <Text style={s.chipText}>{items.length} TOTALES</Text>
            </View>
          </View>
          <Text style={s.subtitle}>Gestiona activaciones y experiencias en tus propiedades</Text>
        </View>

        {/* Banner crear */}
        <View style={[s.cardLow, { flexDirection: 'row', alignItems: 'center', gap: 14 }]}>
          <View style={s.metricIconBox}>
            <PartyPopper size={20} color={c.secondary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: c.onSurface, fontWeight: '700', fontSize: 15 }}>¿Nueva experiencia?</Text>
            <Text style={s.metaText}>Monetiza tus espacios con activaciones</Text>
          </View>
          <Pressable style={s.primaryButton} onPress={() => router.push('/(owner)/eventos/crear')}>
            <Plus size={16} color={c.onPrimary} />
            <Text style={s.primaryButtonText}>Crear Evento</Text>
          </Pressable>
        </View>

        {/* Buscador */}
        <View style={s.searchBar}>
          <Search size={18} color={c.onSurfaceVariant} />
          <TextInput
            style={s.searchInput}
            placeholder="Buscar por nombre o fecha..."
            placeholderTextColor={c.onSurfaceVariant}
            value={query}
            onChangeText={setQuery}
          />
          <SlidersHorizontal size={18} color={c.onSurfaceVariant} />
        </View>

        {/* Filtros */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filterRow}>
          {FILTERS.map((f, i) => (
            <Pressable
              key={f}
              style={[s.filterChip, filter === i && s.filterChipActive]}
              onPress={() => setFilter(i)}
            >
              <Text style={filter === i ? s.filterChipTextActive : s.filterChipText}>{f}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {eliminar.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {eliminar.error?.message ?? 'No se pudo eliminar el evento.'}
            </Text>
          </View>
        ) : null}

        {/* Estados de carga / error / vacío */}
        {isLoading ? (
          <View style={s.centerBox}>
            <ActivityIndicator color={c.secondary} />
            <Text style={s.stateText}>Cargando tus eventos...</Text>
          </View>
        ) : isError ? (
          <View style={s.centerBox}>
            <Text style={s.stateTitle}>No pudimos cargar tus eventos</Text>
            <Text style={s.stateText}>Revisa tu conexión e inténtalo de nuevo.</Text>
            <Pressable style={s.retryButton} onPress={() => refetch()}>
              <RotateCcw size={16} color={c.secondary} />
              <Text style={s.retryText}>Reintentar</Text>
            </Pressable>
          </View>
        ) : filtradas.length === 0 ? (
          <View style={s.centerBox}>
            <PartyPopper size={36} color={c.onSurfaceVariant} />
            <Text style={s.stateTitle}>
              {query.trim() ? 'Sin resultados' : 'Aún no tienes eventos'}
            </Text>
            <Text style={s.stateText}>
              {query.trim()
                ? `No encontramos eventos para «${query.trim()}».`
                : 'Crea tu primer evento para activar tus espacios.'}
            </Text>
          </View>
        ) : (
          filtradas.map((e) => (
            <View key={e.id} style={s.card}>
              <View style={s.sectionHeaderRow}>
                {/* Decorativo: el backend no expone estado de aprobación. */}
                <View style={s.badgeSuccess}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
                  <Text style={s.badgeSuccessText}>PROGRAMADO</Text>
                </View>
                {e.reviews > 0 ? (
                  <View style={s.ratingPill}>
                    <Star size={13} color={c.warning} />
                    <Text style={s.ratingText}>{e.rating.toFixed(1)} ({e.reviews})</Text>
                  </View>
                ) : (
                  <View style={s.chip}>
                    <Clock size={13} color={c.onSurfaceVariant} />
                    <Text style={s.chipText}>Sin reseñas</Text>
                  </View>
                )}
              </View>

              <View style={s.eventRow}>
                <Image source={{ uri: EVENT_IMAGE }} style={{ width: 72, height: 72, borderRadius: 14 }} />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={s.propertyTitle}>{e.nombre}</Text>
                  <View style={s.metaRow}>
                    <Calendar size={14} color={c.secondary} />
                    <Text style={s.metaText}>{e.fecha}</Text>
                  </View>
                  <View style={s.metaRow}>
                    <Clock size={14} color={c.secondary} />
                    <Text style={s.metaText}>{e.horario}</Text>
                  </View>
                </View>
              </View>

              {/*
                Se quitó la sección "Propiedades vinculadas": el backend solo
                tiene POST /propiedad-evento, sin GET, así que no hay forma de
                saber a qué propiedades pertenece un evento. Mostrar nombres
                inventados aquí daría información falsa, no decoración.
              */}

              <View style={s.ctaRow}>
                <Pressable
                  style={[s.ghostButton, { flex: 1 }]}
                  onPress={() => router.push({ pathname: '/(owner)/eventos/[id]', params: { id: e.id } })}
                >
                  <Text style={[s.ghostButtonText, { color: c.secondary }]}>Ver Detalle</Text>
                  <ArrowRight size={16} color={c.secondary} />
                </Pressable>
                <Pressable
                  style={s.iconButton}
                  onPress={() => router.push({ pathname: '/(owner)/eventos/crear', params: { id: e.id } })}
                >
                  <Pencil size={16} color={c.secondary} />
                </Pressable>
                <Pressable
                  style={s.iconButtonDanger}
                  onPress={() => confirmarBorrado(e.id, e.nombre)}
                  disabled={eliminar.isPending}
                  accessibilityLabel={`Eliminar ${e.nombre}`}
                >
                  <Trash2 size={16} color={c.dangerSoft} />
                </Pressable>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
