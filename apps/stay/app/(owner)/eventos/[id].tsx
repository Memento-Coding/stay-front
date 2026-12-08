import { useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Text, FotoFondo } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  ArrowLeft,
  PartyPopper,
  Building2,
  ChevronRight,
  Calendar,
  Clock,
  Star,
  Pencil,
  Trash2,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react-native';
import { useEvento, useDeleteEvento } from '@stay/api';
import { toOwnerEvento, useMisEventosView } from '../../../hooks/owner/useMisEventosView';
import { t } from '@stay/i18n';

export default function DetalleEvento() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const { id } = useLocalSearchParams<{ id: string }>();
  const [showDelete, setShowDelete] = useState(false);

  const query = useEvento(id);
  const eliminar = useDeleteEvento();
  // GET /evento/{id} no trae la relación con propiedades; la lista del
  // propietario sí (ver stay-serverless-app, get-eventos-by-propietario-id).
  const misEventos = useMisEventosView();
  const vinculadas = misEventos.items.find((ev) => ev.id === id)?.propiedades ?? null;

  const header = (
    <View style={[s.header, { paddingHorizontal: 20 }]}>
      <View style={s.headerLeft}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t('comun.volver')}>
          <ArrowLeft size={24} color={c.onSurface} />
        </Pressable>
        <Text style={[s.headerTitle, { fontSize: 18 }]}>{t('oed.titulo')}</Text>
      </View>
    </View>
  );

  if (query.isLoading) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        {header}
        <View style={s.centerBox}>
          <ActivityIndicator color={c.secondary} />
          <Text style={s.stateText}>{t('oed.cargando')}</Text>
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
          <Text style={s.stateTitle}>{t('evento.noDisponible')}</Text>
          <Text style={s.stateText}>
            {query.isError
              ? t('evento.errCargar')
              : t('evento.noEncontrado')}
          </Text>
          <Pressable style={s.retryButton} onPress={() => query.refetch()}>
            <RotateCcw size={16} color={c.secondary} />
            <Text style={s.retryText}>{t('comun.reintentar')}</Text>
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
        <View style={s.detailHero}>
          <FotoFondo uri={e.foto} icono={PartyPopper} style={s.detailHeroImage} scrimVariant="full" />
          <View style={{ padding: 16, gap: 6 }}>
            <View style={s.badgeSuccess}>
              <PartyPopper size={13} color={c.secondary} />
              <Text style={s.badgeSuccessText}>{t('evento.etiqueta')}</Text>
            </View>
            <Text style={[s.displayTitle, { color: '#FFFFFF' }]} numberOfLines={2}>{e.nombre}</Text>
          </View>
        </View>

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
          <Text style={s.sectionTitle}>{t('oed.estado')}</Text>
          <View style={s.badgeSuccess}>
            <CheckCircle2 size={13} color={c.secondary} />
            <Text style={s.badgeSuccessText}>{t('dash.programado')}</Text>
          </View>
        </View>

        {/* Propiedad donde se realiza. Se oculta si el backend aún no informa la relación. */}
        {vinculadas ? (
          <View style={s.card}>
            <Text style={s.sectionTitle}>
              {vinculadas.length > 1 ? t('oed.propiedades') : t('oed.propiedad')}
            </Text>
            {vinculadas.length === 0 ? (
              <Text style={s.stateText}>{t('oed.sinVinculo')}</Text>
            ) : (
              vinculadas.map((prop) => (
                <Pressable
                  key={prop.id}
                  style={[s.metaRow, { paddingVertical: 6 }]}
                  onPress={() => router.push(`/(owner)/propiedades/${prop.id}` as never)}
                  accessibilityRole="button"
                  accessibilityLabel={t('oed.verPropiedad', { nombre: prop.nombre })}
                >
                  <Building2 size={16} color={c.secondary} />
                  <Text style={{ color: c.onSurface, fontWeight: '600', flex: 1 }} numberOfLines={1}>
                    {prop.nombre}
                  </Text>
                  <ChevronRight size={18} color={c.onSurfaceVariant} />
                </Pressable>
              ))
            )}
          </View>
        ) : null}

        {/* Calificación */}
        <View style={[s.card, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
          <Text style={{ color: c.onSurface, fontWeight: '600' }}>{t('oed.calificacion')}</Text>
          <View style={s.ratingPill}>
            <Star size={14} color={c.secondary} />
            <Text style={s.ratingText}>
              {e.reviews > 0 ? `${e.rating.toFixed(1)} (${e.reviews})` : t('owner.sinResenas')}
            </Text>
          </View>
        </View>

        {eliminar.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {eliminar.error?.message ?? t('oevt.errEliminar')}
            </Text>
          </View>
        ) : null}

        {/* CTAs */}
        <View style={s.ctaRow}>
          <Pressable style={[s.ghostButton, { flex: 1 }]} onPress={() => router.push({ pathname: '/(owner)/eventos/crear', params: { id } })}>
            <Pencil size={16} color={c.onSurface} />
            <Text style={s.ghostButtonText}>{t('comun.editar')}</Text>
          </Pressable>
          <Pressable style={[s.dangerButton, { flex: 1 }]} onPress={() => setShowDelete(true)}>
            <Trash2 size={16} color={c.onSurface} />
            <Text style={s.dangerButtonText}>{t('comun.eliminar')}</Text>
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
            <Text style={s.modalTitle}>{t('oed.eliminarPregunta')}</Text>
            <Text style={s.modalText}>
              {t('oed.eliminarTexto', { nombre: e.nombre })}
            </Text>
            <Pressable
              style={s.modalDangerButton}
              onPress={confirmarBorrado}
              disabled={eliminar.isPending}
            >
              {eliminar.isPending ? (
                <ActivityIndicator color={c.modalDangerText} />
              ) : (
                <>
                  <Trash2 size={18} color={c.modalDangerText} />
                  <Text style={s.modalDangerText}>{t('oed.siEliminar')}</Text>
                </>
              )}
            </Pressable>
            <Pressable style={s.modalCancel} onPress={() => setShowDelete(false)}>
              <Text style={s.modalCancelText}>{t('oed.cancelarVolver')}</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
