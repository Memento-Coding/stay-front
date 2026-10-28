import { useState } from 'react';
import {
  View,
  ScrollView,
  Image,
  Pressable,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Text } from '@stay/ui';
import { ownerStyles as s, ownerColors as c } from '@stay/styles';
import {
  ArrowLeft,
  User,
  PartyPopper,
  Calendar,
  Clock,
  Star,
  Pencil,
  Trash2,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react-native';
import { useEvento, useDeleteEvento } from '@stay/api';
import { toOwnerEvento } from '../../../hooks/owner/useMisEventosView';

// El backend no expone imagen de evento; se usa una de apoyo para la cabecera.
const EVENT_HERO = 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80';

export default function DetalleEvento() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [showDelete, setShowDelete] = useState(false);

  const query = useEvento(id);
  const eliminar = useDeleteEvento();

  const header = (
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
  );

  if (query.isLoading) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        {header}
        <View style={s.centerBox}>
          <ActivityIndicator color={c.secondary} />
          <Text style={s.stateText}>Cargando el evento...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Sin fallback silencioso: si el id no existe, se dice claramente.
  if (query.isError || !query.data) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        {header}
        <View style={s.centerBox}>
          <Text style={s.stateTitle}>Evento no disponible</Text>
          <Text style={s.stateText}>
            {query.isError
              ? 'No pudimos cargar este evento.'
              : 'No encontramos el evento solicitado.'}
          </Text>
          <Pressable style={s.retryButton} onPress={() => query.refetch()}>
            <RotateCcw size={16} color={c.secondary} />
            <Text style={s.retryText}>Reintentar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const e = toOwnerEvento(query.data);

  const confirmarBorrado = () => {
    eliminar.mutate(e.id, {
      onSuccess: () => {
        setShowDelete(false);
        router.back();
      },
    });
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      {header}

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

        <Image source={{ uri: EVENT_HERO }} style={s.detailHero} />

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
        </View>

        {/* Estado: decorativo, el backend no expone aprobación ni aforo. */}
        <View style={s.sectionHeaderRow}>
          <Text style={s.sectionTitle}>Estado</Text>
          <View style={s.badgeSuccess}>
            <CheckCircle2 size={13} color={c.secondary} />
            <Text style={s.badgeSuccessText}>Programado</Text>
          </View>
        </View>

        {/*
          Se quitó "Propiedades vinculadas": solo existe POST
          /propiedad-evento, sin GET, así que no hay forma de consultar a qué
          propiedades está asociado un evento.
        */}

        {/* Calificación */}
        <View style={[s.card, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
          <Text style={{ color: c.onSurface, fontWeight: '600' }}>Calificación del evento</Text>
          <View style={s.ratingPill}>
            <Star size={14} color={c.secondary} />
            <Text style={s.ratingText}>
              {e.reviews > 0 ? `${e.rating.toFixed(1)} (${e.reviews})` : 'Sin reseñas'}
            </Text>
          </View>
        </View>

        {eliminar.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {eliminar.error?.message ?? 'No se pudo eliminar el evento.'}
            </Text>
          </View>
        ) : null}

        {/* CTAs */}
        <View style={s.ctaRow}>
          <Pressable style={[s.ghostButton, { flex: 1 }]} onPress={() => router.push({ pathname: '/(owner)/eventos/crear', params: { id } })}>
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
              Estás a punto de eliminar el evento &ldquo;{e.nombre}&rdquo;. Dejará de
              aparecer en la app y en tu agenda.
            </Text>
            <Pressable
              style={s.modalDangerButton}
              onPress={confirmarBorrado}
              disabled={eliminar.isPending}
            >
              {eliminar.isPending ? (
                <ActivityIndicator color="#7F1D1D" />
              ) : (
                <>
                  <Trash2 size={18} color="#7F1D1D" />
                  <Text style={s.modalDangerText}>Sí, Eliminar Evento</Text>
                </>
              )}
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
