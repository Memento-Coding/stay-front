import { useState } from 'react';
import { View, ScrollView, Image, Pressable, TextInput } from 'react-native';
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
  Building2,
  SlidersHorizontal,
  Pencil,
  Trash2,
  ArrowRight,
} from 'lucide-react-native';
import { OwnerHeader } from '../../../../components/owner/OwnerHeader';
import { eventos } from '../../../../utils/owner/mockData';

const FILTERS = ['Todos (14)', 'Próximos (8)', 'Completados (4)'];

export default function OwnerEventos() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(0);

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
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
              <Text style={s.chipText}>14 TOTALES</Text>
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
            placeholder="Buscar por nombre, fecha o propiedad..."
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

        {/* Lista */}
        {eventos.map((e) => (
          <View key={e.id} style={s.card}>
            <View style={s.sectionHeaderRow}>
              <View style={e.estado === 'En revisión' ? s.badgeWarn : s.badgeSuccess}>
                <View
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: e.estado === 'En revisión' ? c.warning : c.secondary,
                  }}
                />
                <Text style={e.estado === 'En revisión' ? s.badgeWarnText : s.badgeSuccessText}>
                  {e.estado.toUpperCase()}
                </Text>
              </View>
              {e.rating ? (
                <View style={s.ratingPill}>
                  <Star size={13} color={c.warning} />
                  <Text style={s.ratingText}>{e.rating} ({e.reviews})</Text>
                </View>
              ) : (
                <View style={s.chip}>
                  <Clock size={13} color={c.onSurfaceVariant} />
                  <Text style={s.chipText}>Validando Espacios</Text>
                </View>
              )}
            </View>

            <View style={s.eventRow}>
              <Image source={{ uri: e.imagen }} style={{ width: 72, height: 72, borderRadius: 14 }} />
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

            <Text style={s.eyebrow}>Propiedades vinculadas ({e.propiedadesVinculadas.length})</Text>
            <View style={s.selectedChipRow}>
              {e.propiedadesVinculadas.map((p) => (
                <View key={p} style={s.selectedChip}>
                  <Building2 size={13} color={c.onSecondaryContainer} />
                  <Text style={s.selectedChipText}>{p}</Text>
                </View>
              ))}
            </View>

            <View style={s.ctaRow}>
              <Pressable
                style={[s.ghostButton, { flex: 1 }]}
                onPress={() => router.push({ pathname: '/(owner)/eventos/[id]', params: { id: e.id } })}
              >
                <Text style={[s.ghostButtonText, { color: c.secondary }]}>Ver Detalle</Text>
                <ArrowRight size={16} color={c.secondary} />
              </Pressable>
              <Pressable style={s.iconButton} onPress={() => router.push('/(owner)/eventos/crear')}>
                <Pencil size={16} color={c.secondary} />
              </Pressable>
              <Pressable style={s.iconButtonDanger}>
                <Trash2 size={16} color={c.dangerSoft} />
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
