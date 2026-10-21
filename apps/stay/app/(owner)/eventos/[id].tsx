import { useState } from 'react';
import { View, ScrollView, Image, Pressable, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Text } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  ArrowLeft,
  User,
  PartyPopper,
  Calendar,
  Clock,
  Building2,
  MapPin,
  Users,
  Star,
  Pencil,
  Trash2,
  CheckCircle2,
} from 'lucide-react-native';
import { getEvento } from '../../../utils/owner/mockData';

export default function DetalleEvento() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const { id } = useLocalSearchParams<{ id: string }>();
  const e = getEvento(id);
  const [showDelete, setShowDelete] = useState(false);

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <View style={[s.header, { paddingHorizontal: 20 }]}>
        <View style={s.headerLeft}>
          <Pressable onPress={() => router.back()}>
            <ArrowLeft size={24} color={c.onSurface} />
          </Pressable>
          <Text style={[s.headerTitle, { fontSize: 18 }]}>Detalle Evento</Text>
        </View>
        <View style={s.avatar}>
          <User size={20} color={c.onPrimary} />
        </View>
      </View>

      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[s.heroBanner, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
          <View style={{ gap: 4 }}>
            <Text style={s.eyebrow}>Gestión de experiencias</Text>
            <Text style={[s.displayTitle, { fontSize: 22 }]}>Detalles de la Celebración</Text>
          </View>
          <View style={s.metricIconBox}>
            <PartyPopper size={20} color={c.secondary} />
          </View>
        </View>

        <Image source={{ uri: e.imagen }} style={s.detailHero} />

        <Text style={s.displayTitle}>{e.nombre}</Text>

        <View style={s.card}>
          <View style={s.metaRow}>
            <Calendar size={16} color={c.secondary} />
            <Text style={{ color: c.onSurface, fontWeight: '600' }}>{e.fecha}</Text>
          </View>
          <View style={s.divider} />
          <View style={s.metaRow}>
            <Clock size={16} color={c.secondary} />
            <Text style={{ color: c.onSurface, fontWeight: '600' }}>{e.horario}</Text>
          </View>
          {e.asistentes && (
            <>
              <View style={s.divider} />
              <View style={s.metaRow}>
                <Users size={16} color={c.secondary} />
                <Text style={{ color: c.onSurface, fontWeight: '600' }}>{e.asistentes} asistentes</Text>
              </View>
            </>
          )}
        </View>

        {/* Estado */}
        <View style={s.sectionHeaderRow}>
          <Text style={s.sectionTitle}>Estado</Text>
          <View style={e.estado === 'En revisión' ? s.badgeWarn : s.badgeSuccess}>
            {e.estado !== 'En revisión' && <CheckCircle2 size={13} color={c.secondary} />}
            <Text style={e.estado === 'En revisión' ? s.badgeWarnText : s.badgeSuccessText}>{e.estado}</Text>
          </View>
        </View>

        {/* Propiedades */}
        <View style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Building2 size={16} color={c.secondary} />
            <Text style={[s.eyebrow, { fontSize: 14 }]}>Propiedades vinculadas ({e.propiedadesVinculadas.length})</Text>
          </View>
          {e.propiedadesVinculadas.map((p) => (
            <View key={p} style={[s.card, { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 14 }]}>
              <Building2 size={18} color={c.secondary} />
              <Text style={{ flex: 1, color: c.onSurface, fontWeight: '600' }}>{p}</Text>
              <MapPin size={16} color={c.onSurfaceVariant} />
            </View>
          ))}
        </View>

        {/* Rating */}
        {e.rating && (
          <View style={[s.card, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
            <Text style={{ color: c.onSurface, fontWeight: '600' }}>Calificación del evento</Text>
            <View style={s.ratingPill}>
              <Star size={14} color={c.secondary} />
              <Text style={s.ratingText}>{e.rating} ({e.reviews})</Text>
            </View>
          </View>
        )}

        {/* CTAs */}
        <View style={s.ctaRow}>
          <Pressable style={[s.ghostButton, { flex: 1 }]} onPress={() => router.push('/(owner)/eventos/crear')}>
            <Pencil size={16} color={c.onSurface} />
            <Text style={s.ghostButtonText}>Editar</Text>
          </Pressable>
          <Pressable style={[s.dangerButton, { flex: 1 }]} onPress={() => setShowDelete(true)}>
            <Trash2 size={16} color={c.onSurface} />
            <Text style={s.dangerButtonText}>Eliminar</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Modal eliminar */}
      <Modal visible={showDelete} transparent animationType="fade" onRequestClose={() => setShowDelete(false)}>
        <View style={s.modalOverlay}>
          <View style={s.modalCard}>
            <View style={s.modalIconBox}>
              <Trash2 size={28} color={c.onSurface} />
            </View>
            <Text style={s.modalTitle}>¿Eliminar este evento?</Text>
            <Text style={s.modalText}>
              Estás a punto de eliminar permanentemente el evento &ldquo;{e.nombre}&rdquo; asociado a{' '}
              {e.propiedadesVinculadas.length} propiedades. Esta acción no se puede deshacer y cancelará las reservas
              registradas.
            </Text>
            <View style={s.modalStatsRow}>
              <View style={s.modalStat}>
                <Text style={s.modalStatValue}>{e.propiedadesVinculadas.length}</Text>
                <Text style={s.modalStatLabel}>Sedes desvinculadas</Text>
              </View>
              <View style={s.modalStat}>
                <Text style={s.modalStatValue}>84</Text>
                <Text style={s.modalStatLabel}>Tickets a reembolsar</Text>
              </View>
            </View>
            <Pressable style={s.modalDangerButton} onPress={() => { setShowDelete(false); router.back(); }}>
              <Trash2 size={18} color={c.modalDangerText} />
              <Text style={s.modalDangerText}>Sí, Eliminar Evento</Text>
            </Pressable>
            <Pressable style={s.modalCancel} onPress={() => setShowDelete(false)}>
              <Text style={s.modalCancelText}>Cancelar / Volver</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
