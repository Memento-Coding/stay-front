import { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text } from '@stay/ui';
import { createPreferencesStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  Search,
  Check,
  Plus,
  ArrowRight,
  ArrowLeft,
  User,
  AlertCircle,
  RotateCcw,
} from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import { homeRouteForUser } from '../../utils/auth/redirectByRole';
import {
  useCategorias,
  usePreferencias,
  useSavePreferencias,
} from '../../utils/preferencias/hooks';
import { MAX_PREFERENCIAS, type Categoria } from '../../utils/preferencias/api';
import {
  buildShuffledPool,
  sampleWindow,
  SAMPLE_SIZE,
} from '../../utils/preferencias/sampling';

export default function PreferenciasScreen() {
  const router = useRouter();
  const s = useThemedStyles(createPreferencesStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const usuario = useAuthStore((st) => st.usuario);
  const userId = usuario?.id_usuario;

  const goHome = () => router.replace(homeRouteForUser(usuario) as never);

  // --- Verificación de preferencias existentes (gating) ---
  const prefsQuery = usePreferencias(userId);

  // Si el backend confirma que YA tiene preferencias, saltar la pantalla.
  useEffect(() => {
    if (prefsQuery.isSuccess && prefsQuery.data.length > 0) {
      goHome();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefsQuery.isSuccess, prefsQuery.data]);

  // --- Catálogo de categorías ---
  const categoriasQuery = useCategorias();

  // Pool barajado estable (se calcula una vez cuando llega el catálogo).
  const poolRef = useRef<Categoria[] | null>(null);
  const pool = useMemo(() => {
    if (!categoriasQuery.data) return [];
    if (!poolRef.current) {
      poolRef.current = buildShuffledPool(categoriasQuery.data);
    }
    return poolRef.current;
  }, [categoriasQuery.data]);

  const [windowOffset, setWindowOffset] = useState(0);
  const visibles = useMemo(() => sampleWindow(pool, windowOffset), [pool, windowOffset]);

  const [seleccion, setSeleccion] = useState<string[]>([]);
  const [query, setQuery] = useState('');

  const saveMutation = useSavePreferencias(userId);

  const atLimit = seleccion.length >= MAX_PREFERENCIAS;

  const toggle = (slug: string) => {
    setSeleccion((prev) => {
      if (prev.includes(slug)) return prev.filter((x) => x !== slug);
      if (prev.length >= MAX_PREFERENCIAS) return prev; // respeta el límite
      return [...prev, slug];
    });
  };

  const handleExplorarMas = () => {
    if (pool.length > SAMPLE_SIZE) setWindowOffset((o) => o + SAMPLE_SIZE);
  };

  const handleGuardar = () => {
    if (seleccion.length === 0) return;
    saveMutation.mutate(seleccion, { onSuccess: goHome });
  };

  // Filtro por texto:
  // - Sin query  → ventana visible paginada (comportamiento de exploración).
  // - Con query  → busca en TODO el pool, evaluando categoria + slug + terminos_busqueda.
  const filtradas = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return visibles;
    return pool.filter((cat) => {
      const nombre = (cat.categoria || cat.slug).toLowerCase();
      const terminos = (cat.terminos_busqueda ?? '').toLowerCase();
      const slug = cat.slug.toLowerCase();
      return nombre.includes(q) || slug.includes(q) || terminos.includes(q);
    });
  }, [pool, visibles, query]);

  // ----------------------------------------------------------------
  // Estado 1: verificando preferencias (evita flash de la pantalla).
  // ----------------------------------------------------------------
  if (prefsQuery.isLoading || (prefsQuery.isSuccess && prefsQuery.data.length > 0)) {
    return (
      <SafeAreaView style={s.centerBox}>
        <ActivityIndicator color={c.secondary} />
        <Text style={s.stateText}>Preparando tu experiencia...</Text>
      </SafeAreaView>
    );
  }

  // ----------------------------------------------------------------
  // Estado 2: error al verificar preferencias (no asume usuario nuevo).
  // ----------------------------------------------------------------
  if (prefsQuery.isError) {
    return (
      <SafeAreaView style={s.centerBox}>
        <AlertCircle size={40} color={c.dangerSoft} />
        <Text style={s.stateTitle}>No pudimos verificar tus preferencias</Text>
        <Text style={s.stateText}>
          Revisa tu conexión e inténtalo de nuevo.
        </Text>
        <Pressable style={s.retryButton} onPress={() => prefsQuery.refetch()}>
          <RotateCcw size={16} color={c.secondary} />
          <Text style={s.retryText}>Reintentar</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  // ----------------------------------------------------------------
  // Estado 3: catálogo cargando / error de catálogo.
  // ----------------------------------------------------------------
  if (categoriasQuery.isLoading) {
    return (
      <SafeAreaView style={s.centerBox}>
        <ActivityIndicator color={c.secondary} />
        <Text style={s.stateText}>Cargando categorías...</Text>
      </SafeAreaView>
    );
  }

  if (categoriasQuery.isError) {
    return (
      <SafeAreaView style={s.centerBox}>
        <AlertCircle size={40} color={c.dangerSoft} />
        <Text style={s.stateTitle}>No pudimos cargar las categorías</Text>
        <Text style={s.stateText}>Revisa tu conexión e inténtalo de nuevo.</Text>
        <Pressable style={s.retryButton} onPress={() => categoriasQuery.refetch()}>
          <RotateCcw size={16} color={c.secondary} />
          <Text style={s.retryText}>Reintentar</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  // ----------------------------------------------------------------
  // Estado 4: selección de preferencias.
  // ----------------------------------------------------------------
  const progreso = seleccion.length / MAX_PREFERENCIAS;

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top bar (consistente con la pantalla de selección de cuenta) */}
        <View style={s.topBar}>
          <View style={s.brandRow}>
            <Pressable
              onPress={() => (router.canGoBack() ? router.back() : goHome())}
              hitSlop={10}
            >
              <ArrowLeft size={22} color={c.onSurface} />
            </Pressable>
            <Text style={s.brand}>Stay</Text>
            <Text style={s.brandMuted}>· Configuración inicial</Text>
          </View>
          <View style={s.avatar}>
            <User size={18} color={c.onPrimary} />
          </View>
        </View>

        {/* Progreso de pasos (paso 2 de 2 del onboarding de usuario) */}
        <View style={s.stepRow}>
          <View style={s.stepPill}>
            <View style={s.stepDot} />
            <Text style={s.stepText}>Paso 2 de 2 · Personalización</Text>
          </View>
          <Text style={s.stepMeta}>Preferencias</Text>
        </View>
        <View style={s.segments}>
          <View style={[s.segment, s.segmentActive]} />
          <View style={[s.segment, s.segmentCurrent]} />
        </View>

        {/* Título */}
        <Text style={s.title}>¿Qué te gusta?</Text>
        <Text style={s.subtitle}>
          Selecciona tus preferencias para descubrir alojamientos que se adapten a ti
        </Text>

        {/* Buscador */}
        <View style={s.searchBar}>
          <Search size={18} color={c.onSurfaceVariant} />
          <TextInput
            style={s.searchInput}
            placeholder="Buscar intereses o categorías..."
            placeholderTextColor={c.onSurfaceVariant}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        {/* Contador + progreso */}
        <View style={s.counterRow}>
          <View style={s.counterDot} />
          <Text style={s.counterText}>
            Intereses elegidos:{' '}
            <Text style={s.counterValue}>
              {seleccion.length} de {MAX_PREFERENCIAS}
            </Text>
          </Text>
          <View style={s.progressTrack}>
            <View style={[s.progressFill, { width: `${progreso * 100}%` }]} />
          </View>
        </View>

        {atLimit ? (
          <Text style={s.limitNote}>
            Llegaste al máximo de {MAX_PREFERENCIAS}. Desmarca una para elegir otra.
          </Text>
        ) : null}

        {/* Error de guardado (con la selección intacta para reintentar) */}
        {saveMutation.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {saveMutation.error?.message ??
                'No se pudieron guardar tus preferencias. Inténtalo de nuevo.'}
            </Text>
          </View>
        ) : null}

        {/* Grid de categorías (sin iconos) */}
        <View style={s.grid}>
          {filtradas.map((cat) => {
            const slug = cat.slug || cat.categoria;
            const selected = seleccion.includes(slug);
            const disabled = !selected && atLimit;
            return (
              <Pressable
                key={slug}
                testID={`pref-${slug}`}
                onPress={() => toggle(slug)}
                disabled={disabled}
                style={[
                  s.cardBase,
                  selected && s.cardSelected,
                  disabled && s.cardDisabled,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected, disabled }}
              >
                <Text style={[s.cardText, selected && s.cardTextSelected]} numberOfLines={2}>
                  {cat.categoria || cat.slug}
                </Text>
                {selected ? (
                  <View style={s.check}>
                    <Check size={14} color={c.onPrimary} />
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        {/* Explorar más (solo cuando no hay búsqueda activa) */}
        {pool.length > SAMPLE_SIZE && !query.trim() ? (
          <Pressable style={s.exploreButton} onPress={handleExplorarMas}>
            <Plus size={16} color={c.secondary} />
            <Text style={s.exploreText}>Explorar más categorías</Text>
          </Pressable>
        ) : null}

        {/* Mensaje cuando la búsqueda no tiene resultados */}
        {query.trim() !== '' && filtradas.length === 0 ? (
          <View style={s.centerBox}>
            <Search size={32} color={c.onSurfaceVariant} />
            <Text style={s.stateTitle}>Sin resultados</Text>
            <Text style={s.stateText}>
              No encontramos categorías para «{query.trim()}». Intenta otro término.
            </Text>
          </View>
        ) : null}
      </ScrollView>

      {/* Footer sticky */}
      <View style={s.footer}>
        <Pressable
          style={[
            s.primaryButton,
            (seleccion.length === 0 || saveMutation.isPending) && s.primaryButtonDisabled,
          ]}
          onPress={handleGuardar}
          disabled={seleccion.length === 0 || saveMutation.isPending}
        >
          {saveMutation.isPending ? (
            <ActivityIndicator color={c.onPrimary} />
          ) : (
            <>
              <Text style={s.primaryButtonText}>Empezar a viajar con Stay</Text>
              <ArrowRight size={18} color={c.onPrimary} />
            </>
          )}
        </Pressable>
        {seleccion.length > 0 && !saveMutation.isPending ? (
          <Pressable onPress={() => setSeleccion([])}>
            <Text style={s.resetText}>Restablecer selección</Text>
          </Pressable>
        ) : null}
      </View>
    </SafeAreaView>
  );
}
