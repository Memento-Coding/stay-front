import { useState, useEffect, useRef, useMemo } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  Animated,
  Easing,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text, Button } from '@stay/ui';
import { type Palette } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Navigation,
  Star,
  Route,
  Footprints,
  Plus,
  RotateCcw,
} from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import {
  AgentError,
  PESOS_PRESETS,
  resumirItinerario,
  type ItinerarioResult,
  type Parada,
  type PesosPreset,
  type Presupuesto,
} from '../../utils/agente/api';
import { useGenerarItinerario } from '../../utils/agente/hooks';
import { useCurrentLocation } from '../../utils/location/useCurrentLocation';
import {
  useCategorias,
  usePreferencias,
} from '../../utils/preferencias/hooks';
import {
  buildShuffledPool,
  sampleWindow,
  SAMPLE_SIZE,
} from '../../utils/preferencias/sampling';
import type { Categoria } from '../../utils/preferencias/api';
import {
  usePropiedadesView,
  normalizarNombre,
} from '../../hooks/usePropiedadesView';
import MapaRuta from '../../components/MapaRuta';

// Todo el catálogo del backend de dev es de Tuluá; el agente usa la ciudad
// para acotar la búsqueda.
const CIUDAD = 'TULUA';

// El backend IGNORA cantidad_lugares (devuelve siempre 10 paradas). Se deja
// el selector porque el valor se sigue enviando por si lo implementan.
const CANTIDADES = [2, 3, 4, 5];

const PESOS_OPCIONES: { key: PesosPreset; label: string }[] = [
  { key: 'cerca', label: 'Cerca' },
  { key: 'equilibrado', label: 'Equilibrado' },
  { key: 'relevante', label: 'Relevante' },
];

const PRESUPUESTOS: Presupuesto[] = ['bajo', 'medio', 'alto'];

// Mensajes que van rotando mientras el agente trabaja.
const MENSAJES_CARGA = [
  'Analizando tus gustos...',
  'Buscando los mejores lugares cerca de ti...',
  'Calculando distancias y rutas...',
  'Ordenando tu itinerario perfecto...',
  'Redactando tu plan con IA...',
];

// ---------------------------------------------------------------------
// Loader animado: 3 puntos pulsantes + mensaje que rota.
// ---------------------------------------------------------------------
function LoaderAnimado({ styles, colors }: { styles: AgenteStyles; colors: Palette['colors'] }) {
  const d1 = useRef(new Animated.Value(0)).current;
  const d2 = useRef(new Animated.Value(0)).current;
  const d3 = useRef(new Animated.Value(0)).current;
  const [msgIndex, setMsgIndex] = useState(0);
  const msgOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulso = (val: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(val, {
            toValue: 1,
            duration: 400,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(val, {
            toValue: 0,
            duration: 400,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );

    const anims = [pulso(d1, 0), pulso(d2, 150), pulso(d3, 300)];
    anims.forEach((a) => a.start());
    return () => anims.forEach((a) => a.stop());
  }, [d1, d2, d3]);

  // Rotar el mensaje cada 1.8s con fade.
  useEffect(() => {
    const id = setInterval(() => {
      Animated.timing(msgOpacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start(() => {
        setMsgIndex((i) => (i + 1) % MENSAJES_CARGA.length);
        Animated.timing(msgOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }).start();
      });
    }, 1800);
    return () => clearInterval(id);
  }, [msgOpacity]);

  const dotStyle = (val: Animated.Value) => ({
    transform: [
      { scale: val.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1.3] }) },
    ],
    opacity: val.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }),
  });

  return (
    <View style={styles.loadingBox}>
      <View style={styles.pulseCircle}>
        <Sparkles size={30} color={colors.tertiary} />
      </View>
      <View style={styles.dotsRow}>
        <Animated.View style={[styles.dotPulse, dotStyle(d1)]} />
        <Animated.View style={[styles.dotPulse, dotStyle(d2)]} />
        <Animated.View style={[styles.dotPulse, dotStyle(d3)]} />
      </View>
      <Animated.Text style={[styles.loadingText, { opacity: msgOpacity }]}>
        {MENSAJES_CARGA[msgIndex]}
      </Animated.Text>
    </View>
  );
}

// ---------------------------------------------------------------------
// Tarjeta de parada con animación de aparición escalonada.
// ---------------------------------------------------------------------
function ParadaCard({
  parada,
  index,
  ultima,
  activa,
  idPropiedad,
  onPress,
  onVerDetalle,
  styles,
  colors,
}: {
  parada: Parada;
  index: number;
  ultima: boolean;
  activa: boolean;
  /** Id en la BD de negocio, si el nombre de la parada se pudo resolver. */
  idPropiedad?: string;
  onPress: () => void;
  onVerDetalle: (id: string) => void;
  styles: AgenteStyles;
  colors: Palette['colors'];
}) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 400,
      delay: index * 140, // stagger
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [anim, index]);

  const p = parada;
  return (
    <Animated.View
      style={{
        opacity: anim,
        transform: [
          {
            translateY: anim.interpolate({
              inputRange: [0, 1],
              outputRange: [24, 0],
            }),
          },
        ],
      }}
    >
      <Pressable onPress={onPress} style={styles.stepRow}>
        <View style={styles.timeline}>
          <View style={[styles.dot, activa && styles.dotActive]}>
            <Text style={styles.dotText}>{p.orden}</Text>
          </View>
          {!ultima ? <View style={styles.line} /> : null}
        </View>

        <View style={[styles.stepCard, activa && styles.stepCardActive]}>
          <View style={styles.stepTop}>
            <View style={styles.horaPill}>
              <Clock size={12} color={colors.primary} />
              <Text style={styles.horaText}>{p.hora}</Text>
            </View>
            {p.actividad ? (
              <Text style={styles.actividad}>{p.actividad}</Text>
            ) : null}
          </View>

          <Text style={styles.lugarNombre}>{p.nombre}</Text>

          <View style={styles.metaRow}>
            {p.categoria ? (
              <View style={styles.metaItem}>
                <MapPin size={12} color={colors.text.tertiary} />
                <Text style={styles.metaText}>{p.categoria}</Text>
              </View>
            ) : null}
            {typeof p.distancia_desde_anterior_km === 'number' ? (
              <View style={styles.metaItem}>
                <Navigation size={12} color={colors.text.tertiary} />
                <Text style={styles.metaText}>
                  {p.distancia_desde_anterior_km} km
                </Text>
              </View>
            ) : null}
            {p.calificacion ? (
              <View style={styles.metaItem}>
                <Star size={12} color={colors.tertiary} />
                <Text style={styles.metaText}>{p.calificacion}</Text>
              </View>
            ) : null}
          </View>

          {/* Solo se ofrece navegación si la parada existe en la BD. */}
          {idPropiedad ? (
            <Pressable
              style={styles.verDetalle}
              onPress={() => onVerDetalle(idPropiedad)}
            >
              <Text style={styles.verDetalleText}>Ver detalle del lugar</Text>
              <ChevronRight size={14} color={colors.tertiary} />
            </Pressable>
          ) : null}
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default function AgenteScreen() {
  const router = useRouter();
  const userId = useAuthStore((st) => st.usuario?.id_usuario);
  const styles = useThemedStyles(createAgenteStyles);
  const { palette } = useTheme();
  const colors = palette.colors;

  // Pide permiso y obtiene la ubicación actual al entrar al módulo.
  const { coords, status: locStatus, error: locError, retry: retryLocation } =
    useCurrentLocation();

  // Catálogo real de categorías (68) en lugar de una lista fija.
  const categoriasQuery = useCategorias();
  const prefsQuery = usePreferencias(userId);

  const [seleccionadas, setSeleccionadas] = useState<string[]>([]);
  const [tocado, setTocado] = useState(false);
  const [cantidad, setCantidad] = useState(3);
  const [preset, setPreset] = useState<PesosPreset>('equilibrado');
  const [presupuesto, setPresupuesto] = useState<Presupuesto>('medio');
  const [error, setError] = useState<string | undefined>();
  const [paradaActiva, setParadaActiva] = useState<number | null>(null);
  const [windowOffset, setWindowOffset] = useState(0);

  const generar = useGenerarItinerario();
  const resultado: ItinerarioResult | null = generar.data ?? null;

  // Precarga la selección con las preferencias guardadas del usuario, que el
  // backend persiste como nombres canónicos: justo lo que espera `categorias`.
  useEffect(() => {
    if (tocado) return;
    if (prefsQuery.isSuccess && prefsQuery.data.length > 0) {
      setSeleccionadas(prefsQuery.data);
    }
  }, [prefsQuery.isSuccess, prefsQuery.data, tocado]);

  // Pool barajado estable del catálogo.
  const poolRef = useRef<Categoria[] | null>(null);
  const pool = useMemo(() => {
    if (!categoriasQuery.data) return [];
    if (!poolRef.current) {
      poolRef.current = buildShuffledPool(categoriasQuery.data);
    }
    return poolRef.current;
  }, [categoriasQuery.data]);

  const visibles = useMemo(
    () => sampleWindow(pool, windowOffset),
    [pool, windowOffset],
  );

  // Las preferencias ya elegidas se muestran siempre, aunque no caigan en la
  // ventana visible del catálogo.
  const chips = useMemo(() => {
    const nombres = new Set(visibles.map((cat) => cat.categoria || cat.slug));
    const extra = seleccionadas.filter((nombre) => !nombres.has(nombre));
    return [...extra, ...visibles.map((cat) => cat.categoria || cat.slug)];
  }, [visibles, seleccionadas]);

  // Índice nombre -> id_propiedad para hacer navegables las paradas.
  // Reutiliza la lista de propiedades ya cacheada por home/explore; si todavía
  // no está cargada, las paradas simplemente no son pulsables.
  const { raw: todasPropiedades } = usePropiedadesView();
  const indicePorNombre = useMemo(() => {
    const m = new Map<string, string>();
    for (const p of todasPropiedades) {
      m.set(normalizarNombre(p.nombre), p.id_propiedad);
    }
    return m;
  }, [todasPropiedades]);

  const togglePref = (nombre: string) => {
    setTocado(true);
    setSeleccionadas((prev) =>
      prev.includes(nombre)
        ? prev.filter((x) => x !== nombre)
        : [...prev, nombre]
    );
  };

  const handleGenerar = () => {
    if (seleccionadas.length === 0) {
      setError('Elige al menos una preferencia');
      return;
    }
    if (!coords) {
      setError('Necesitamos tu ubicación para generar el itinerario.');
      return;
    }
    setError(undefined);
    setParadaActiva(null);
    generar.mutate({
      lat: coords.lat,
      lon: coords.lon,
      ciudad: CIUDAD,
      // El agente usa `preferencias` como texto libre (búsqueda vectorial) y
      // `categorias` como filtro estricto por nombre canónico.
      preferencias: seleccionadas,
      categorias: seleccionadas,
      presupuesto,
      pesos: PESOS_PRESETS[preset],
      cantidad_lugares: cantidad,
      tiempo_disponible_horas: 5,
    });
  };

  const mensajeError =
    error ??
    (generar.isError
      ? generar.error instanceof AgentError
        ? generar.error.message
        : 'No se pudo generar el itinerario. Inténtalo de nuevo.'
      : undefined);

  const cargandoCatalogo = categoriasQuery.isLoading;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ChevronLeft size={26} color={colors.text.primary} />
        </Pressable>
        <View style={styles.headerTitleRow}>
          <Sparkles size={18} color={colors.tertiary} />
          <Text style={styles.headerTitle}>Planificador IA</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.subtitle}>
          Cuéntanos qué te gusta y nuestro agente te arma un itinerario cerca de ti.
        </Text>

        {/* Estado de ubicación */}
        <View style={styles.locBanner}>
          <MapPin
            size={16}
            color={
              locStatus === 'granted'
                ? colors.tertiary
                : locStatus === 'denied' || locStatus === 'error'
                  ? colors.dangerSoft
                  : colors.text.tertiary
            }
          />
          {locStatus === 'requesting' || locStatus === 'idle' ? (
            <Text style={styles.locText}>Obteniendo tu ubicación...</Text>
          ) : locStatus === 'granted' && coords ? (
            <Text style={styles.locText}>
              Ubicación detectada ({coords.lat.toFixed(4)}, {coords.lon.toFixed(4)})
            </Text>
          ) : (
            <View style={styles.locDeniedRow}>
              <Text style={[styles.locText, styles.flex1, { color: colors.dangerSoft }]}>
                {locError ?? 'No pudimos acceder a tu ubicación.'}
              </Text>
              <Pressable onPress={retryLocation} hitSlop={8}>
                <Text style={styles.locRetry}>Reintentar</Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Preferencias */}
        <Text style={styles.sectionLabel}>¿Qué te apetece?</Text>

        {prefsQuery.isSuccess && prefsQuery.data.length > 0 && !tocado ? (
          <Text style={styles.hint}>
            Partimos de tus {prefsQuery.data.length} preferencias guardadas.
          </Text>
        ) : null}

        {cargandoCatalogo ? (
          <View style={styles.inlineLoader}>
            <ActivityIndicator color={colors.tertiary} />
            <Text style={styles.metaText}>Cargando categorías...</Text>
          </View>
        ) : categoriasQuery.isError ? (
          <View style={styles.inlineLoader}>
            <Text style={[styles.metaText, { color: colors.dangerSoft }]}>
              No pudimos cargar las categorías.
            </Text>
            <Pressable
              style={styles.retryChip}
              onPress={() => categoriasQuery.refetch()}
            >
              <RotateCcw size={14} color={colors.tertiary} />
              <Text style={styles.locRetry}>Reintentar</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={styles.chipsWrap}>
              {chips.map((nombre) => {
                const activo = seleccionadas.includes(nombre);
                return (
                  <Pressable
                    key={nombre}
                    onPress={() => togglePref(nombre)}
                    disabled={generar.isPending}
                    style={[styles.chip, activo && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, activo && styles.chipTextActive]}>
                      {nombre}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {pool.length > SAMPLE_SIZE ? (
              <Pressable
                style={styles.exploreButton}
                onPress={() => setWindowOffset((o) => o + SAMPLE_SIZE)}
              >
                <Plus size={16} color={colors.tertiary} />
                <Text style={styles.locRetry}>Explorar más categorías</Text>
              </Pressable>
            ) : null}
          </>
        )}

        {/* Cantidad. Nota: el backend ignora este valor y devuelve 10 paradas. */}
        <Text style={styles.sectionLabel}>¿Cuántos lugares?</Text>
        <View style={styles.countRow}>
          {CANTIDADES.map((n) => {
            const activo = cantidad === n;
            return (
              <Pressable
                key={n}
                onPress={() => setCantidad(n)}
                disabled={generar.isPending}
                style={[styles.countChip, activo && styles.countChipActive]}
              >
                <Text
                  style={[styles.countText, activo && styles.countTextActive]}
                >
                  {n}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Pesos del ranking */}
        <Text style={styles.sectionLabel}>¿Qué priorizamos?</Text>
        <View style={styles.chipsWrap}>
          {PESOS_OPCIONES.map((opt) => {
            const activo = preset === opt.key;
            return (
              <Pressable
                key={opt.key}
                onPress={() => setPreset(opt.key)}
                disabled={generar.isPending}
                style={[styles.chip, activo && styles.chipActive]}
              >
                <Text style={[styles.chipText, activo && styles.chipTextActive]}>
                  {opt.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Presupuesto */}
        <Text style={styles.sectionLabel}>Presupuesto</Text>
        <View style={styles.chipsWrap}>
          {PRESUPUESTOS.map((p) => {
            const activo = presupuesto === p;
            return (
              <Pressable
                key={p}
                onPress={() => setPresupuesto(p)}
                disabled={generar.isPending}
                style={[styles.chip, activo && styles.chipActive]}
              >
                <Text style={[styles.chipText, activo && styles.chipTextActive]}>
                  {p}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {mensajeError ? <Text style={styles.error}>{mensajeError}</Text> : null}

        {/* Botón */}
        {!generar.isPending ? (
          <View style={styles.generateButtonWrap}>
            <Button
              onPress={handleGenerar}
              icon={Sparkles}
              variant="success"
              disabled={!coords}
            >
              {coords ? 'Generar itinerario' : 'Esperando ubicación...'}
            </Button>
          </View>
        ) : null}

        {/* Loader animado */}
        {generar.isPending ? <LoaderAnimado styles={styles} colors={colors} /> : null}

        {/* Resultado */}
        {resultado && !generar.isPending ? (
          (() => {
            const resumen = resumirItinerario(resultado);
            const conCoords = resultado.itinerario.some(
              (p) => typeof p.lat === 'number' && typeof p.lon === 'number'
            );
            return (
              <View style={styles.resultWrap}>
                {/* Tarjeta-resumen construida desde el JSON (no texto crudo) */}
                <View style={styles.resumenCard}>
                  <View style={styles.resumenHeader}>
                    <Sparkles size={16} color={colors.text.secondary} />
                    <Text style={styles.resumenHeaderText}>
                      Tu plan en {resultado.ciudad}
                    </Text>
                  </View>
                  <View style={styles.resumenStats}>
                    <View style={styles.resumenStat}>
                      <Route size={18} color={colors.text.secondary} />
                      <Text style={styles.resumenNum}>{resumen.total}</Text>
                      <Text style={styles.resumenLabel}>paradas</Text>
                    </View>
                    <View style={styles.resumenDivider} />
                    <View style={styles.resumenStat}>
                      <Clock size={18} color={colors.text.secondary} />
                      <Text style={styles.resumenNum}>{resumen.horaInicio}</Text>
                      <Text style={styles.resumenLabel}>inicio</Text>
                    </View>
                    <View style={styles.resumenDivider} />
                    <View style={styles.resumenStat}>
                      <Footprints size={18} color={colors.text.secondary} />
                      <Text style={styles.resumenNum}>
                        {resumen.distanciaTotal}
                      </Text>
                      <Text style={styles.resumenLabel}>km a pie</Text>
                    </View>
                  </View>
                </View>

                {/* Mapa de la ruta */}
                {conCoords && coords ? (
                  <MapaRuta
                    paradas={resultado.itinerario}
                    inicio={{ lat: coords.lat, lon: coords.lon }}
                    activa={paradaActiva}
                    onSelectParada={(i) => setParadaActiva(i)}
                  />
                ) : null}

                <Text style={styles.rutaTitle}>Itinerario paso a paso</Text>

                {resultado.itinerario.map((p, i) => (
                  <ParadaCard
                    key={`${p.orden}-${p.nombre}`}
                    parada={p}
                    index={i}
                    ultima={i === resultado.itinerario.length - 1}
                    activa={paradaActiva === i}
                    idPropiedad={indicePorNombre.get(normalizarNombre(p.nombre))}
                    onPress={() =>
                      setParadaActiva((prev) => (prev === i ? null : i))
                    }
                    onVerDetalle={(id) => router.push(`/place/${id}`)}
                    styles={styles}
                    colors={colors}
                  />
                ))}

                {/* Botón para volver a generar */}
                <View style={styles.regenerateWrap}>
                  <Button
                    onPress={handleGenerar}
                    icon={Sparkles}
                    variant="success"
                  >
                    Generar otro itinerario
                  </Button>
                </View>
              </View>
            );
          })()
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const createAgenteStyles = (p: Palette) => {
  const colors = p.colors;
  return StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.text.primary },
  scroll: { paddingHorizontal: 20, paddingBottom: 120 },
  subtitle: {
    color: colors.surfaceOpacity,
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  locBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.surfaceTint,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  locText: { color: colors.text.primary, fontSize: 13 },
  locDeniedRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locRetry: { color: colors.tertiary, fontSize: 13, fontWeight: '700' },
  sectionLabel: {
    color: colors.text.primary,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 12,
    marginTop: 8,
  },
  hint: {
    color: colors.text.tertiary,
    fontSize: 12,
    marginBottom: 10,
  },
  inlineLoader: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 18,
  },
  retryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.borderTint,
    backgroundColor: colors.surfaceTint,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.text.primary, fontSize: 13 },
  chipTextActive: { color: colors.text.secondary, fontWeight: '700' },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    marginTop: 12,
  },
  countRow: { flexDirection: 'row', gap: 12 },
  countChip: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.borderTint,
    backgroundColor: colors.surfaceTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  countText: { color: colors.text.primary, fontSize: 16, fontWeight: '600' },
  countTextActive: { color: colors.text.secondary },
  error: { color: colors.dangerSoft, marginTop: 16, textAlign: 'center' },
  // Loader
  loadingBox: { marginTop: 40, alignItems: 'center', gap: 18 },
  pulseCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.surfaceTintStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotsRow: { flexDirection: 'row', gap: 10 },
  dotPulse: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.tertiary,
  },
  loadingText: {
    color: colors.text.primary,
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 20,
    minHeight: 20,
  },
  // Tarjeta-resumen (construida desde el JSON)
  resumenCard: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },
  resumenHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 14,
  },
  resumenHeaderText: {
    color: colors.text.secondary,
    fontWeight: '800',
    fontSize: 15,
  },
  resumenStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resumenStat: { flex: 1, alignItems: 'center', gap: 2 },
  resumenNum: { color: colors.text.secondary, fontSize: 18, fontWeight: '800', fontVariant: ['tabular-nums'] },
  resumenLabel: { color: colors.text.secondary, fontSize: 11, opacity: 0.8 },
  resumenDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.borderTint,
  },
  rutaTitle: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 18,
  },
  // Timeline
  stepRow: { flexDirection: 'row', gap: 14 },
  timeline: { alignItems: 'center', width: 30 },
  dot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: { backgroundColor: colors.warning },
  dotText: { color: colors.text.primary, fontWeight: '700', fontSize: 13 },
  line: { width: 2, flex: 1, backgroundColor: colors.borderTint, marginVertical: 4 },
  stepCard: {
    flex: 1,
    backgroundColor: colors.surfaceTintStrong,
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  stepCardActive: {
    backgroundColor: colors.surfaceTintActive,
    borderWidth: 1,
    borderColor: colors.warning,
  },
  stepTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  horaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  horaText: { color: colors.primary, fontSize: 12, fontWeight: '700' },
  actividad: { color: colors.tertiary, fontSize: 12, fontWeight: '600' },
  lugarNombre: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { color: colors.text.tertiary, fontSize: 12 },
  verDetalle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 12,
  },
  verDetalleText: {
    color: colors.tertiary,
    fontSize: 13,
    fontWeight: '700',
  },
  headerSpacer: { width: 26 },
  flex1: { flex: 1 },
  generateButtonWrap: { marginTop: 24 },
  resultWrap: { marginTop: 28 },
  regenerateWrap: { marginTop: 12 },
  });
};

type AgenteStyles = ReturnType<typeof createAgenteStyles>;
