import { useState, useEffect, useRef } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text, Button } from '@stay/ui';
import { type Palette } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  Sparkles,
  ChevronLeft,
  Clock,
  MapPin,
  Navigation,
  Star,
  Route,
  Footprints,
} from 'lucide-react-native';
import {
  generarItinerario,
  AgentError,
  type ItinerarioResult,
  type Parada,
} from '../../utils/agente/api';
import { useCurrentLocation } from '../../utils/location/useCurrentLocation';
import MapaRuta from '../../components/MapaRuta';

// Resumen calculado a partir del JSON del agente (nada de texto crudo).
function resumirItinerario(res: ItinerarioResult) {
  const paradas = res.itinerario;
  const total = paradas.length;
  const horaInicio = paradas[0]?.hora ?? '10:00';
  const horaFin = paradas[total - 1]?.hora ?? horaInicio;
  const distanciaTotal = paradas.reduce(
    (acc, p) => acc + (p.distancia_desde_anterior_km ?? 0),
    0
  );
  // Tipos de actividad únicos, para un chip-resumen.
  const actividades = Array.from(
    new Set(paradas.map((p) => p.actividad).filter(Boolean))
  );
  return {
    total,
    horaInicio,
    horaFin,
    distanciaTotal: Math.round(distanciaTotal * 10) / 10,
    actividades,
  };
}

const PREFERENCIAS_SUGERIDAS = [
  'comida italiana',
  'café',
  'panadería',
  'bar',
  'farmacia',
  'peluquería',
  'ropa',
  'libros',
];

const CANTIDADES = [2, 3, 4, 5];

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
function LoaderAnimado() {
  const styles = useThemedStyles(createStyles);
  const { palette } = useTheme();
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
        <Sparkles size={30} color={palette.colors.tertiary} />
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
  onPress,
}: {
  parada: Parada;
  index: number;
  ultima: boolean;
  activa: boolean;
  onPress: () => void;
}) {
  const styles = useThemedStyles(createStyles);
  const { palette } = useTheme();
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
              <Clock size={12} color={palette.colors.primary} />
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
                <MapPin size={12} color={palette.colors.text.tertiary} />
                <Text style={styles.metaText}>{p.categoria}</Text>
              </View>
            ) : null}
            {typeof p.distancia_desde_anterior_km === 'number' ? (
              <View style={styles.metaItem}>
                <Navigation size={12} color={palette.colors.text.tertiary} />
                <Text style={styles.metaText}>
                  {p.distancia_desde_anterior_km} km
                </Text>
              </View>
            ) : null}
            {p.calificacion ? (
              <View style={styles.metaItem}>
                <Star size={12} color={palette.colors.tertiary} />
                <Text style={styles.metaText}>{p.calificacion}</Text>
              </View>
            ) : null}
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default function AgenteScreen() {
  const router = useRouter();
  const styles = useThemedStyles(createStyles);
  const { palette } = useTheme();
  // Pide permiso y obtiene la ubicación actual al entrar al módulo.
  const { coords, status: locStatus, error: locError, retry: retryLocation } =
    useCurrentLocation();
  const [seleccionadas, setSeleccionadas] = useState<string[]>([
    'comida italiana',
    'café',
  ]);
  const [cantidad, setCantidad] = useState(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [resultado, setResultado] = useState<ItinerarioResult | null>(null);
  const [paradaActiva, setParadaActiva] = useState<number | null>(null);

  // Animación de aparición del bloque de resultado (fade in).
  const resultAnim = useRef(new Animated.Value(0)).current;

  const togglePref = (p: string) => {
    setSeleccionadas((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  const handleGenerar = async () => {
    if (seleccionadas.length === 0) {
      setError('Elige al menos una preferencia');
      return;
    }
    if (!coords) {
      setError('Necesitamos tu ubicación para generar el itinerario.');
      return;
    }
    setError(undefined);
    setLoading(true);
    setResultado(null);
    setParadaActiva(null);
    resultAnim.setValue(0);
    console.log('[Itinerario] Coordenadas actuales:', {
      lat: coords.lat,
      lon: coords.lon,
    });
    try {
      const res = await generarItinerario({
        lat: coords.lat,
        lon: coords.lon,
        preferencias: seleccionadas,
        cantidad_lugares: cantidad,
        tiempo_disponible_horas: 5,
      });
      setResultado(res);
      Animated.timing(resultAnim, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    } catch (e) {
      const msg =
        e instanceof AgentError
          ? e.message
          : 'No se pudo generar el itinerario. Inténtalo de nuevo.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ChevronLeft size={26} color={palette.colors.text.primary} />
        </Pressable>
        <View style={styles.headerTitleRow}>
          <Sparkles size={18} color={palette.colors.tertiary} />
          <Text style={styles.headerTitle}>Planificador IA</Text>
        </View>
        <View style={{ width: 26 }} />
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
                ? palette.colors.tertiary
                : locStatus === 'denied' || locStatus === 'error'
                  ? palette.colors.dangerSoft
                  : palette.colors.text.tertiary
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
              <Text style={[styles.locText, { color: palette.colors.dangerSoft, flex: 1 }]}>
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
        <View style={styles.chipsWrap}>
          {PREFERENCIAS_SUGERIDAS.map((p) => {
            const activo = seleccionadas.includes(p);
            return (
              <Pressable
                key={p}
                onPress={() => togglePref(p)}
                disabled={loading}
                style={[styles.chip, activo && styles.chipActive]}
              >
                <Text style={[styles.chipText, activo && styles.chipTextActive]}>
                  {p}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Cantidad */}
        <Text style={styles.sectionLabel}>¿Cuántos lugares?</Text>
        <View style={styles.countRow}>
          {CANTIDADES.map((n) => {
            const activo = cantidad === n;
            return (
              <Pressable
                key={n}
                onPress={() => setCantidad(n)}
                disabled={loading}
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

        {error ? <Text style={styles.error}>{error}</Text> : null}

        {/* Botón */}
        {!loading ? (
          <View style={{ marginTop: 24 }}>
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
        {loading ? <LoaderAnimado /> : null}

        {/* Resultado */}
        {resultado && !loading ? (
          (() => {
            const resumen = resumirItinerario(resultado);
            const conCoords = resultado.itinerario.some(
              (p) => typeof p.lat === 'number' && typeof p.lon === 'number'
            );
            return (
              <Animated.View
                style={{
                  marginTop: 28,
                  opacity: resultAnim,
                  transform: [
                    {
                      translateY: resultAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [20, 0],
                      }),
                    },
                  ],
                }}
              >
                {/* Tarjeta-resumen construida desde el JSON (no texto crudo) */}
                <View style={styles.resumenCard}>
                  <View style={styles.resumenHeader}>
                    <Sparkles size={16} color={palette.colors.background} />
                    <Text style={styles.resumenHeaderText}>
                      Tu plan en {resultado.ciudad}
                    </Text>
                  </View>
                  <View style={styles.resumenStats}>
                    <View style={styles.resumenStat}>
                      <Route size={18} color={palette.colors.background} />
                      <Text style={styles.resumenNum}>{resumen.total}</Text>
                      <Text style={styles.resumenLabel}>paradas</Text>
                    </View>
                    <View style={styles.resumenDivider} />
                    <View style={styles.resumenStat}>
                      <Clock size={18} color={palette.colors.background} />
                      <Text style={styles.resumenNum}>{resumen.horaInicio}</Text>
                      <Text style={styles.resumenLabel}>inicio</Text>
                    </View>
                    <View style={styles.resumenDivider} />
                    <View style={styles.resumenStat}>
                      <Footprints size={18} color={palette.colors.background} />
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
                    onPress={() =>
                      setParadaActiva((prev) => (prev === i ? null : i))
                    }
                  />
                ))}

                {/* Botón para volver a generar */}
                <View style={{ marginTop: 12 }}>
                  <Button
                    onPress={handleGenerar}
                    icon={Sparkles}
                    variant="success"
                  >
                    Generar otro itinerario
                  </Button>
                </View>
              </Animated.View>
            );
          })()
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (p: Palette) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: p.colors.background },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 12,
    },
    headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    headerTitle: { fontSize: 18, fontWeight: '700', color: p.colors.text.primary },
    scroll: { paddingHorizontal: 20, paddingBottom: 120 },
    subtitle: {
      color: p.colors.surfaceOpacity,
      fontSize: 14,
      marginBottom: 16,
      lineHeight: 20,
    },
    locBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      backgroundColor: p.colors.surfaceTint,
      borderRadius: 12,
      paddingVertical: 10,
      paddingHorizontal: 14,
      marginBottom: 20,
    },
    locText: { color: p.colors.text.primary, fontSize: 13 },
    locDeniedRow: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    locRetry: { color: p.colors.tertiary, fontSize: 13, fontWeight: '700' },
    sectionLabel: {
      color: p.colors.text.primary,
      fontSize: 15,
      fontWeight: '600',
      marginBottom: 12,
      marginTop: 8,
    },
    chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    chip: {
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: p.colors.borderTint,
      backgroundColor: p.colors.surfaceTint,
    },
    chipActive: { backgroundColor: p.colors.tertiary, borderColor: p.colors.tertiary },
    chipText: { color: p.colors.text.primary, fontSize: 13 },
    chipTextActive: { color: p.colors.background, fontWeight: '700' },
    countRow: { flexDirection: 'row', gap: 12 },
    countChip: {
      width: 48,
      height: 48,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: p.colors.borderTint,
      backgroundColor: p.colors.surfaceTint,
      alignItems: 'center',
      justifyContent: 'center',
    },
    countChipActive: { backgroundColor: p.colors.primary, borderColor: p.colors.primary },
    countText: { color: p.colors.text.primary, fontSize: 16, fontWeight: '600' },
    countTextActive: { color: p.colors.text.primary },
    error: { color: p.colors.dangerSoft, marginTop: 16, textAlign: 'center' },
    // Loader
    loadingBox: { marginTop: 40, alignItems: 'center', gap: 18 },
    pulseCircle: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: p.colors.surfaceTintStrong,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dotsRow: { flexDirection: 'row', gap: 10 },
    dotPulse: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: p.colors.tertiary,
    },
    loadingText: {
      color: p.colors.text.primary,
      fontSize: 14,
      textAlign: 'center',
      paddingHorizontal: 20,
      minHeight: 20,
    },
    // Tarjeta-resumen (construida desde el JSON)
    resumenCard: {
      backgroundColor: p.colors.tertiary,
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
      color: p.colors.background,
      fontWeight: '800',
      fontSize: 15,
    },
    resumenStats: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    resumenStat: { flex: 1, alignItems: 'center', gap: 2 },
    resumenNum: { color: p.colors.background, fontSize: 18, fontWeight: '800' },
    resumenLabel: { color: p.colors.background, fontSize: 11, opacity: 0.75 },
    resumenDivider: {
      width: 1,
      height: 36,
      backgroundColor: p.colors.overlayTint,
    },
    rutaTitle: {
      color: p.colors.text.primary,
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
      backgroundColor: p.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dotActive: { backgroundColor: p.colors.warning },
    dotText: { color: p.colors.text.primary, fontWeight: '700', fontSize: 13 },
    line: { width: 2, flex: 1, backgroundColor: p.colors.borderTint, marginVertical: 4 },
    stepCard: {
      flex: 1,
      backgroundColor: p.colors.surfaceTintStrong,
      borderRadius: 16,
      padding: 14,
      marginBottom: 16,
    },
    stepCardActive: {
      backgroundColor: p.colors.surfaceTintActive,
      borderWidth: 1,
      borderColor: p.colors.warning,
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
      backgroundColor: p.colors.surface,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 999,
    },
    horaText: { color: p.colors.primary, fontSize: 12, fontWeight: '700' },
    actividad: { color: p.colors.tertiary, fontSize: 12, fontWeight: '600' },
    lugarNombre: {
      color: p.colors.text.primary,
      fontSize: 16,
      fontWeight: '700',
      marginBottom: 8,
    },
    metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
    metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    metaText: { color: p.colors.text.tertiary, fontSize: 12 },
  });
