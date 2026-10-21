import { useState } from 'react';
import { View, ScrollView, Image, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '@stay/ui';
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
} from 'lucide-react-native';
import { OwnerHeader } from '../../../../components/owner/OwnerHeader';
import { propiedades, eventos, reviews } from '../../../../utils/owner/mockData';

const SUB = ['Todos', 'Propiedades (2)', 'Eventos (3)'];

export default function OwnerResenas() {
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const [tab, setTab] = useState<'general' | 'mias'>('general');
  const [query, setQuery] = useState('Terraza');
  const [sub, setSub] = useState(0);

  const prop = propiedades[1]!; // Terraza Sky Lounge

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <OwnerHeader title="Calificaciones Perfil" />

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
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Search size={20} color={c.secondary} />
                <TextInput
                  style={[s.inputText, { fontSize: 20, fontWeight: '700' }]}
                  value={query}
                  onChangeText={setQuery}
                  placeholderTextColor={c.onSurfaceVariant}
                />
                <Pressable onPress={() => setQuery('')} style={s.iconButton}>
                  <X size={16} color={c.onSurfaceVariant} />
                </Pressable>
              </View>
            </View>

            {/* Sub-filtros */}
            <View style={s.filterRow}>
              {SUB.map((f, i) => (
                <Pressable key={f} style={[s.filterChip, sub === i && s.filterChipActive]} onPress={() => setSub(i)}>
                  <Text style={sub === i ? s.filterChipTextActive : s.filterChipText}>{f}</Text>
                </Pressable>
              ))}
            </View>

            {/* Propiedades encontradas */}
            <View style={s.sectionHeaderRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Building2 size={16} color={c.secondary} />
                <Text style={[s.eyebrow, { fontSize: 14 }]}>Propiedades encontradas</Text>
              </View>
              <Text style={s.metaText}>1 coincidencia</Text>
            </View>

            <Pressable style={[s.card, { flexDirection: 'row', gap: 12 }]}>
              <Image source={{ uri: prop.imagen }} style={{ width: 90, height: 90, borderRadius: 14 }} />
              <View style={{ flex: 1, gap: 4 }}>
                <View style={s.sectionHeaderRow}>
                  <View style={s.badgeSuccess}>
                    <Text style={s.badgeSuccessText}>PROPIEDAD</Text>
                  </View>
                  <ChevronRight size={18} color={c.onSurfaceVariant} />
                </View>
                <Text style={s.propertyTitle}>{prop.nombre}</Text>
                <View style={s.metaRow}>
                  <MapPin size={13} color={c.onSurfaceVariant} />
                  <Text style={s.metaText}>Cra 7 #72-41</Text>
                </View>
                <View style={s.metaRow}>
                  <View style={s.chip}>
                    <Text style={s.chipText}>Capacidad: 120 pax</Text>
                  </View>
                  <Text style={[s.metaText, { color: c.secondary }]}>Activa</Text>
                </View>
              </View>
            </Pressable>

            {/* Eventos asociados */}
            <View style={s.sectionHeaderRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <PartyPopper size={16} color={c.secondary} />
                <Text style={[s.eyebrow, { fontSize: 14 }]}>Eventos asociados</Text>
              </View>
              <Text style={s.metaText}>2 coincidencias</Text>
            </View>

            {eventos.slice(0, 2).map((e) => (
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
                    <Building2 size={13} color={c.secondary} />
                    <Text style={s.metaText}>{e.propiedad}</Text>
                  </View>
                </View>
                <Pressable style={s.iconButton}>
                  <CalendarCog size={18} color={c.secondary} />
                </Pressable>
              </View>
            ))}
          </>
        ) : (
          <>
            {/* Mis calificaciones */}
            <View style={s.sectionHeaderRow}>
              <Text style={s.sectionTitle}>Reseñas recibidas</Text>
              <View style={s.ratingPill}>
                <Star size={14} color={c.secondary} />
                <Text style={s.ratingText}>4.9 promedio</Text>
              </View>
            </View>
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
