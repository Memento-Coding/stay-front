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
import { t } from '@stay/i18n';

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
    t('oprop.todas', { n: items.length }),
    t('oprop.conResenas'),
    t('oprop.masCalificadas'),
  ];

  const confirmarBorrado = (id: string, nombre: string) => {
    Alert.alert(
      t('oprop.eliminarTitulo'),
      t('comun.seguroEliminar', { nombre }),
      [
        { text: t('comun.cancelar'), style: 'cancel' },
        {
          text: t('comun.eliminar'),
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
        <OwnerHeader title={t('owner.tabPropiedades')} />

        <View style={[s.sectionHeaderRow, { alignItems: 'flex-start' }]}>
          <View style={s.sectionHeaderTitle}>
            <Text style={s.displayTitle} numberOfLines={1}>{t('oprop.mis')}</Text>
            <View style={[s.badgeSuccess, { marginTop: 8 }]}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
              <Text style={s.badgeSuccessText}>{items.length} activas</Text>
            </View>
          </View>
          <Pressable style={s.headerActionButton} onPress={() => router.push('/(owner)/propiedades/crear')}>
            <Plus size={18} color={c.secondary} />
            <Text style={s.headerActionButtonText}>{t('oprop.crear')}</Text>
          </Pressable>
        </View>

        {/* Buscador */}
        <View style={s.searchBar}>
          <Search size={18} color={c.onSurfaceVariant} />
          <TextInput
            style={s.searchInput}
            placeholder={t('oprop.buscar')}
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
              {eliminar.error?.message ?? t('oprop.errEliminar')}
            </Text>
          </View>
        ) : null}

        {/* Estados de carga / error / vacío */}
        {isLoading ? (
          <View style={s.centerBox}>
            <ActivityIndicator color={c.secondary} />
            <Text style={s.stateText}>{t('oprop.cargando')}</Text>
          </View>
        ) : isError ? (
          <View style={s.centerBox}>
            <Text style={s.stateTitle}>{t('oprop.errCargar')}</Text>
            <Text style={s.stateText}>{t('comun.revisaConexion')}</Text>
            <Pressable style={s.retryButton} onPress={() => refetch()}>
              <RotateCcw size={16} color={c.secondary} />
              <Text style={s.retryText}>{t('comun.reintentar')}</Text>
            </Pressable>
          </View>
        ) : filtradas.length === 0 ? (
          <View style={s.centerBox}>
            <Building2 size={36} color={c.onSurfaceVariant} />
            <Text style={s.stateTitle}>
              {query.trim() ? t('comun.sinResultados') : t('oprop.sinPropiedades')}
            </Text>
            <Text style={s.stateText}>
              {query.trim()
                ? t('oprop.sinResultadosPara', { q: query.trim() })
                : t('oprop.creaPrimera')}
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
                    <Text style={s.listImageTagText}>{t('oprop.activa')}</Text>
                  </View>
                  <View style={[s.ratingPill, { position: 'absolute', top: 12, right: 12, backgroundColor: c.tagBg }]}>
                    <Star size={13} color={c.warning} />
                    <Text style={[s.ratingText, { color: c.onSurface }]}>
                      {p.reviews > 0 ? `${p.rating.toFixed(1)} (${p.reviews})` : t('owner.sinResenas')}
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
                      <Text style={s.primaryButtonText}>{t('comun.verDetalle')}</Text>
                    </Pressable>
                    <Pressable
                      style={s.iconButton}
                      onPress={() => router.push({ pathname: '/(owner)/propiedades/crear', params: { id: p.id } })}
                      accessibilityLabel={t('comun.editarNombre', { nombre: p.nombre })}
                    >
                      <Pencil size={16} color={c.secondary} />
                    </Pressable>
                    <Pressable
                      style={s.iconButtonDanger}
                      onPress={() => confirmarBorrado(p.id, p.nombre)}
                      disabled={eliminar.isPending}
                      accessibilityLabel={t('comun.eliminarNombre', { nombre: p.nombre })}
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
