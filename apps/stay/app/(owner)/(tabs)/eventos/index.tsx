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
import { t } from '@stay/i18n';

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
  const FILTERS = [t('oevt.todos', { n: items.length }), t('oevt.proximos'), t('oevt.pasados')];

  const confirmarBorrado = (id: string, nombre: string) => {
    Alert.alert(t('oevt.eliminarTitulo'), t('comun.seguroEliminar', { nombre }), [
      { text: t('comun.cancelar'), style: 'cancel' },
      {
        text: t('comun.eliminar'),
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
        <OwnerHeader title={t('owner.tabEventos')} />

        <View style={{ gap: 6 }}>
          <View style={s.badgeSuccess}>
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
            <Text style={s.badgeSuccessText}>{t('oevt.agenda')}</Text>
          </View>
          <View style={s.sectionHeaderRow}>
            <Text style={s.displayTitle}>{t('oevt.mis')}</Text>
            <View style={s.chip}>
              <Ticket size={16} color={c.secondary} />
              <Text style={s.chipText}>{t('comun.totales', { n: items.length })}</Text>
            </View>
          </View>
          <Text style={s.subtitle}>{t('oevt.subtitulo')}</Text>
        </View>

        {/* Banner crear */}
        <View style={[s.cardLow, s.promoBanner]}>
          <View style={s.promoBannerTop}>
            <View style={s.metricIconBox}>
              <PartyPopper size={20} color={c.secondary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.promoBannerTitle}>{t('oevt.nuevaExp')}</Text>
              <Text style={s.metaText}>{t('oevt.monetiza')}</Text>
            </View>
          </View>
          <Pressable style={s.primaryButton} onPress={() => router.push('/(owner)/eventos/crear')}>
            <Plus size={16} color={c.onPrimary} />
            <Text style={s.primaryButtonText}>{t('oevt.crear')}</Text>
          </Pressable>
        </View>

        {/* Buscador */}
        <View style={s.searchBar}>
          <Search size={18} color={c.onSurfaceVariant} />
          <TextInput
            style={s.searchInput}
            placeholder={t('oevt.buscar')}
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
              {eliminar.error?.message ?? t('oevt.errEliminar')}
            </Text>
          </View>
        ) : null}

        {/* Estados de carga / error / vacío */}
        {isLoading ? (
          <View style={s.centerBox}>
            <ActivityIndicator color={c.secondary} />
            <Text style={s.stateText}>{t('oevt.cargando')}</Text>
          </View>
        ) : isError ? (
          <View style={s.centerBox}>
            <Text style={s.stateTitle}>{t('oevt.errCargar')}</Text>
            <Text style={s.stateText}>{t('comun.revisaConexion')}</Text>
            <Pressable style={s.retryButton} onPress={() => refetch()}>
              <RotateCcw size={16} color={c.secondary} />
              <Text style={s.retryText}>{t('comun.reintentar')}</Text>
            </Pressable>
          </View>
        ) : filtradas.length === 0 ? (
          <View style={s.centerBox}>
            <PartyPopper size={36} color={c.onSurfaceVariant} />
            <Text style={s.stateTitle}>
              {query.trim() ? t('comun.sinResultados') : t('oevt.sinEventos')}
            </Text>
            <Text style={s.stateText}>
              {query.trim()
                ? t('oevt.sinResultadosPara', { q: query.trim() })
                : t('oevt.creaPrimero')}
            </Text>
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {filtradas.map((e) => (
            <View key={e.id} style={s.card}>
              <View style={s.sectionHeaderRow}>
                {/* Decorativo: el backend no expone estado de aprobación. */}
                <View style={s.badgeSuccess}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
                  <Text style={s.badgeSuccessText}>{t('oevt.programado')}</Text>
                </View>
                {e.reviews > 0 ? (
                  <View style={s.ratingPill}>
                    <Star size={13} color={c.warning} />
                    <Text style={s.ratingText}>{e.rating.toFixed(1)} ({e.reviews})</Text>
                  </View>
                ) : (
                  <View style={s.chip}>
                    <Clock size={13} color={c.onSurfaceVariant} />
                    <Text style={s.chipText}>{t('owner.sinResenas')}</Text>
                  </View>
                )}
              </View>

              <View style={s.eventRow}>
                <View style={s.dateBox}>
                  <Text style={s.dateMonth}>{e.mes}</Text>
                  <Text style={s.dateDay}>{e.dia}</Text>
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={s.propertyTitle} numberOfLines={2}>{e.nombre}</Text>
                  <View style={s.metaRow}>
                    <Calendar size={14} color={c.secondary} />
                    <Text style={s.metaText} numberOfLines={1}>{e.fecha}</Text>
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
                  <Text style={[s.ghostButtonText, { color: c.secondary }]}>{t('comun.verDetalle')}</Text>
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
                  accessibilityLabel={t('comun.eliminarNombre', { nombre: e.nombre })}
                >
                  <Trash2 size={16} color={c.dangerSoft} />
                </Pressable>
              </View>
            </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
