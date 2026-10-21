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
} from 'lucide-react-native';
import { OwnerHeader } from '../../../../components/owner/OwnerHeader';
import { propiedades } from '../../../../utils/owner/mockData';

const FILTERS = ['Activas (8)', 'En revisión (2)', 'Más eventos'];

export default function OwnerPropiedades() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(0);

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <OwnerHeader title="Propiedades" />

        <View style={s.sectionHeaderRow}>
          <Text style={s.displayTitle}>Mis{'\n'}Propiedades</Text>
          <View style={{ alignItems: 'flex-end', gap: 10 }}>
            <View style={s.badgeSuccess}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
              <Text style={s.badgeSuccessText}>8 activas</Text>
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
            onChangeText={setQuery}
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

        {/* Lista */}
        {propiedades.map((p) => (
          <View key={p.id} style={s.listCard}>
            <View>
              <Image source={{ uri: p.imagen }} style={s.listImage} />
              <View style={s.listImageTag}>
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
                <Text style={s.listImageTagText}>{p.estado.toUpperCase()}</Text>
              </View>
              <View style={[s.ratingPill, { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(2,15,59,0.8)' }]}>
                <Star size={13} color={c.warning} />
                <Text style={s.ratingText}>{p.rating} ({p.reviews})</Text>
              </View>
              <View style={[s.listImageTag, { top: undefined, bottom: 12, backgroundColor: 'rgba(2,15,59,0.7)' }]}>
                <Zap size={14} color={c.secondary} />
                <Text style={s.listImageTagText}>{p.eventosProgramados} eventos programados</Text>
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
                <Pressable style={s.iconButton} onPress={() => router.push('/(owner)/propiedades/crear')}>
                  <Pencil size={16} color={c.secondary} />
                </Pressable>
                <Pressable style={s.iconButtonDanger}>
                  <Trash2 size={16} color={c.dangerSoft} />
                </Pressable>
              </View>
            </View>
          </View>
        ))}

        {/* Rendimiento global */}
        <Pressable style={[s.cardLow, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={s.metricIconBox}>
              <TrendingUp size={18} color={c.secondary} />
            </View>
            <View>
              <Text style={{ color: c.onSurface, fontWeight: '700', fontSize: 15 }}>Rendimiento global</Text>
              <Text style={s.metaText}>12 eventos este mes • 98% ocupación</Text>
            </View>
          </View>
          <ChevronRight size={20} color={c.onSurfaceVariant} />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
