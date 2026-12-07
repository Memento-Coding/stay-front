import { useEffect, useMemo, useState } from 'react';
import {
  View,
  FlatList,
  Pressable,
  TextInput,
  StyleSheet,
  AccessibilityInfo,
} from 'react-native';
import { Text, Skeleton } from '@stay/ui';
import {
  createContainerStyles,
  spacing,
  borderRadius,
  typography,
  type Palette,
} from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { Search, RotateCcw, X, ChevronDown } from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import EventCard from '../../../components/EventCard';
import ExperienceCard from '../../../components/ExperienceCard';
import CategoryChip from '../../../components/CategoryChip';
import { useBusqueda, type ResultadoBusqueda, type TipoResultado } from '../../../hooks/useBusqueda';
import { useCategoriasOrdenadas } from '../../../utils/preferencias/hooks';
import { t, type ClaveTraduccion } from '@stay/i18n';

// El backend no pagina: se muestran bloques de 20 y el usuario decide cuándo
// cargar el siguiente con «Mostrar más» (no hay scroll infinito).
const PAGINA = 20;

const TIPOS: { valor: TipoResultado; label: ClaveTraduccion }[] = [
  { valor: 'todo', label: 'explore.todo' },
  { valor: 'lugar', label: 'explore.lugares' },
  { valor: 'evento', label: 'explore.eventos' },
];

function esTipo(v: unknown): v is TipoResultado {
  return v === 'todo' || v === 'lugar' || v === 'evento';
}

export default function ExploreScreen() {
  const params = useLocalSearchParams<{ q?: string; categoria?: string; tipo?: string }>();
  const usuario = useAuthStore((s) => s.usuario);

  // Theming: paleta activa (claro/oscuro) como fuente de los colores.
  const { palette } = useTheme();
  const colors = palette.colors;
  const containerStyles = useThemedStyles(createContainerStyles);
  const styles = useThemedStyles(createExploreStyles);

  const [consulta, setConsulta] = useState(params.q ?? '');
  const [consultaDebounced, setConsultaDebounced] = useState(params.q ?? '');
  const [tipo, setTipo] = useState<TipoResultado>(esTipo(params.tipo) ? params.tipo : 'todo');
  const [slugCategoria, setSlugCategoria] = useState<string | null>(params.categoria ?? null);
  const [pagina, setPagina] = useState(1);

  // Al llegar desde el home con otros parámetros, la pestaña ya montada se
  // sincroniza con ellos.
  useEffect(() => {
    if (params.q !== undefined) {
      setConsulta(params.q);
      setConsultaDebounced(params.q);
    }
    if (params.categoria !== undefined) setSlugCategoria(params.categoria || null);
    if (esTipo(params.tipo)) setTipo(params.tipo);
  }, [params.q, params.categoria, params.tipo]);

  useEffect(() => {
    const id = setTimeout(() => setConsultaDebounced(consulta), 300);
    return () => clearTimeout(id);
  }, [consulta]);

  const categorias = useCategoriasOrdenadas(usuario?.id_usuario);
  const categoria = useMemo(
    () => categorias.items.find((c) => c.slug === slugCategoria) ?? null,
    [categorias.items, slugCategoria],
  );
  // La categoría elegida va primero para que se vea sin desplazar la fila.
  const chips = useMemo(
    () => (categoria ? [categoria, ...categorias.items.filter((c) => c.slug !== categoria.slug)] : categorias.items),
    [categorias.items, categoria],
  );

  const busqueda = useBusqueda({ consulta: consultaDebounced, tipo, categoria });

  useEffect(() => setPagina(1), [consultaDebounced, tipo, slugCategoria]);

  const total = busqueda.resultados.length;
  const visibles = useMemo(() => busqueda.resultados.slice(0, pagina * PAGINA), [busqueda.resultados, pagina]);
  const restantes = total - visibles.length;
  const filtrando = consultaDebounced.trim().length > 0 || Boolean(categoria);

  // El lector de pantalla no ve cambiar la lista: se anuncia el recuento.
  useEffect(() => {
    if (busqueda.isLoading || !filtrando) return;
    AccessibilityInfo.announceForAccessibility(
      total === 0 ? t('comun.sinResultados') : t(total === 1 ? 'explore.resultado' : 'explore.resultados', { n: total }),
    );
  }, [total, filtrando, busqueda.isLoading]);

  const renderItem = ({ item }: { item: ResultadoBusqueda }) =>
    item.tipo === 'evento' ? (
      <EventCard
        id={item.id}
        title={item.item.title}
        subtitle={item.item.subtitle}
        badge={item.item.badge}
        rating={item.item.rating}
        reviews={item.item.reviews}
        foto={item.item.foto}
        style={styles.celda}
      />
    ) : (
      <ExperienceCard
        id={item.id}
        title={item.item.title}
        subtitle={item.item.address}
        foto={item.item.foto}
        rating={item.item.rating}
        reviews={item.item.reviews}
        style={styles.celda}
      />
    );

  if (busqueda.isLoading) {
    return (
      <SafeAreaView style={containerStyles.base}>
        <View style={styles.loadingWrap}>
          <Text variant="title" accessibilityRole="header">
            {t('explore.titulo')}
          </Text>
          <View
            style={styles.skeletonGrid}
            accessibilityLabel={t('explore.cargando')}
            accessibilityRole="progressbar"
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <View key={i} style={styles.skeletonCell}>
                <Skeleton height={150} radius={borderRadius.lg} />
                <Skeleton height={14} width="80%" />
                <Skeleton height={12} width="55%" />
              </View>
            ))}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (busqueda.isError) {
    return (
      <SafeAreaView style={containerStyles.base}>
        <View style={styles.centerBox}>
          <Text variant="title" accessibilityRole="header">
            {t('explore.titulo')}
          </Text>
          <Text style={styles.stateText}>{t('explore.error')}</Text>
          <Pressable style={styles.retryButton} onPress={busqueda.refetch} accessibilityRole="button">
            <RotateCcw size={16} color={colors.primary} />
            <Text style={styles.retryText}>{t('comun.reintentar')}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const cabecera = (
    <View style={styles.cabecera}>
      <Text variant="title" accessibilityRole="header">
        {t('explore.titulo')}
      </Text>

      <View style={styles.searchBar}>
        <Search size={18} color={colors.text.tertiary} />
        <TextInput
          style={styles.searchInput}
          placeholder={t('explore.placeholder')}
          placeholderTextColor={colors.text.tertiary}
          value={consulta}
          onChangeText={setConsulta}
          returnKeyType="search"
          autoCorrect={false}
          accessibilityLabel={t('comun.buscarLugaresEventos')}
          accessibilityHint={t('explore.hint')}
        />
        {consulta ? (
          <Pressable onPress={() => setConsulta('')} hitSlop={12} accessibilityRole="button" accessibilityLabel={t('explore.borrar')}>
            <X size={18} color={colors.text.tertiary} />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.segmentos} accessibilityRole="tablist">
        {TIPOS.map((tp) => (
          <Pressable
            key={tp.valor}
            style={[styles.segmento, tipo === tp.valor && styles.segmentoActivo]}
            onPress={() => setTipo(tp.valor)}
            accessibilityRole="tab"
            accessibilityState={{ selected: tipo === tp.valor }}
          >
            <Text style={[styles.segmentoTexto, tipo === tp.valor && styles.segmentoTextoActivo]}>{t(tp.label)}</Text>
          </Pressable>
        ))}
      </View>

      {chips.length > 0 ? (
        <FlatList
          horizontal
          data={chips}
          keyExtractor={(c) => c.slug}
          renderItem={({ item }) => (
            <CategoryChip
              label={item.categoria}
              isActive={item.slug === slugCategoria}
              onPress={() => setSlugCategoria((prev) => (prev === item.slug ? null : item.slug))}
              hint={item.slug === slugCategoria ? t('explore.quitarFiltroHint') : undefined}
            />
          )}
          contentContainerStyle={styles.chipsRow}
          showsHorizontalScrollIndicator={false}
          initialNumToRender={6}
          windowSize={3}
        />
      ) : null}

      {categoria ? (
        <Text style={styles.nota}>{t('explore.notaCategoria', { cat: categoria.categoria })}</Text>
      ) : null}

      {busqueda.errorParcial ? (
        <Text style={styles.nota}>{t('explore.parcial')}</Text>
      ) : null}

      {filtrando ? (
        <Text style={styles.recuento} accessibilityLiveRegion="polite">
          {total === 0 ? t('comun.sinResultados') : t(total === 1 ? 'explore.resultado' : 'explore.resultados', { n: total })}
        </Text>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView style={containerStyles.base}>
      <FlatList
        data={visibles}
        keyExtractor={(item) => `${item.tipo}-${item.id}`}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshing={busqueda.isRefetching}
        onRefresh={busqueda.refetch}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={7}
        removeClippedSubviews
        ListHeaderComponent={cabecera}
        ListFooterComponent={
          restantes > 0 ? (
            <Pressable
              style={styles.masButton}
              onPress={() => setPagina((p) => p + 1)}
              accessibilityRole="button"
              accessibilityLabel={t('explore.mostrarMasA11y', { n: Math.min(PAGINA, restantes), restantes })}
            >
              <ChevronDown size={16} color={colors.primary} />
              <Text style={styles.retryText}>{t('explore.mostrarMas', { restantes })}</Text>
            </Pressable>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.stateText}>
              {consultaDebounced.trim()
                ? t('explore.sinResultadosPara', { q: consultaDebounced.trim() })
                : t('explore.sinResultadosFiltros')}
            </Text>
            {filtrando ? (
              <Pressable
                style={styles.retryButton}
                onPress={() => {
                  setConsulta('');
                  setSlugCategoria(null);
                }}
                accessibilityRole="button"
              >
                <Text style={styles.retryText}>{t('explore.quitarFiltros')}</Text>
              </Pressable>
            ) : null}
          </View>
        }
      />
    </SafeAreaView>
  );
}

// Estilos derivados de la paleta activa (reaccionan al modo claro/oscuro).
const createExploreStyles = (p: Palette) =>
  StyleSheet.create({
    cabecera: {
      gap: spacing.md,
      marginBottom: spacing.sm,
    },
    chipsRow: {
      gap: spacing.sm,
    },
    columnWrapper: {
      gap: spacing.lg,
    },
    listContent: {
      padding: spacing.xl,
      gap: spacing.lg,
    },
    emptyWrap: {
      paddingVertical: 48,
      alignItems: 'center',
      gap: spacing.md,
    },
    loadingWrap: {
      flex: 1,
      padding: spacing.xl,
      gap: spacing.lg,
    },
    skeletonGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.lg,
    },
    skeletonCell: {
      flexBasis: '47%',
      flexGrow: 1,
      gap: spacing.sm,
    },
    celda: {
      flex: 1,
      width: undefined,
      // Si la última fila tiene una sola tarjeta, no se estira a todo el ancho.
      maxWidth: '48%',
    },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      backgroundColor: p.colors.surfaceOpacity,
      borderRadius: borderRadius.lg,
      paddingHorizontal: spacing.md,
      minHeight: 48,
    },
    searchInput: {
      flex: 1,
      color: p.colors.text.primary,
      fontSize: typography.fontSize.md,
      paddingVertical: spacing.sm,
    },
    segmentos: {
      flexDirection: 'row',
      gap: spacing.sm,
    },
    segmento: {
      flex: 1,
      minHeight: 44,
      borderRadius: borderRadius.full,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: p.colors.surfaceOpacity,
    },
    segmentoActivo: {
      backgroundColor: p.colors.primary,
    },
    segmentoTexto: {
      color: p.colors.text.primary,
      fontWeight: typography.fontWeight.semiBold,
    },
    segmentoTextoActivo: {
      color: p.colors.text.secondary,
    },
    nota: {
      color: p.colors.text.tertiary,
      fontSize: typography.fontSize.xs,
    },
    recuento: {
      fontSize: typography.fontSize.sm,
      color: p.colors.primary,
      fontWeight: typography.fontWeight.medium,
    },
    centerBox: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xl,
      gap: spacing.md,
    },
    stateText: {
      color: p.colors.text.tertiary,
      textAlign: 'center',
    },
    retryButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.lg,
      minHeight: 44,
      borderRadius: borderRadius.full,
      borderWidth: 1,
      borderColor: p.colors.primary,
    },
    retryText: {
      color: p.colors.primary,
      fontWeight: '700',
    },
    masButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      minHeight: 48,
      marginTop: spacing.md,
      borderRadius: borderRadius.full,
      borderWidth: 1,
      borderColor: p.colors.primary,
    },
  });
