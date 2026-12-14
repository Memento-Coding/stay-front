import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  Animated,
  Easing,
  ActivityIndicator,
  Linking,
  Share,
  useWindowDimensions,
  type ScrollViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as Location from 'expo-location';
import { Text } from '@stay/ui';
import { type Palette } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Star,
  Route,
  Footprints,
  RotateCcw,
  Navigation,
  Share2,
  Maximize2,
  Minimize2,
  Check,
  Heart,
  Search,
  PenLine,
} from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import {
  AgentError,
  resumirItinerario,
  type ItinerarioResult,
  type Parada,
} from '../../utils/agente/api';
import { useGenerarItinerario, useHistorialItinerarios } from '../../utils/agente/hooks';
import { useCurrentLocation } from '../../utils/location/useCurrentLocation';
import { useGustos, useSavePreferencias } from '../../utils/preferencias/hooks';
import { MIN_GUSTOS, aGustos, etiquetaGusto, gustoConEmoji } from '../../utils/preferencias/gustos';
import {
  usePropiedadesView,
  normalizarNombre,
} from '../../hooks/usePropiedadesView';
import { ImagenConRespaldo } from '../../components/ImagenConRespaldo';
import { OtroPlanModal } from '../../components/OtroPlanModal';
import MapaItinerario, { puntosDeParadas } from '../../components/MapaItinerario';
import { t } from '@stay/i18n';

// Todo el catálogo del backend de dev es de Tuluá; el agente usa la ciudad
// para acotar la búsqueda.
const CIUDAD = 'TULUA';

// Tiempo disponible que se le pasa al agente (hoy solo afecta el texto).
const HORAS_DISPONIBLES = 5;

// Ritmo de la animación de la ruta: una parada cada PASO_MS, empezando
// cuando el mapa termina de encuadrar.
const RETARDO_INICIAL_MS = 700;
const PASO_MS = 750;

// Velocidad a pie para estimar minutos entre paradas.
const KM_POR_HORA_A_PIE = 4.5;

// Lo que va contando la pantalla mientras el agente trabaja.
const PASOS_CARGA = [
  'agente.paso1',
  'agente.paso2',
  'agente.paso3',
  'agente.paso4',
  'agente.paso5',
] as const;

const CHIPS_VISIBLES = 8;

type Fase = 'inicio' | 'buscando' | 'revelando' | 'listo';

/** Quita el marcado markdown básico que a veces devuelve el modelo. */
function limpiarTexto(texto: string): string {
  return texto
    .replace(/\*\*|__|`/g, '')
    .replace(/^#+\s*/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function minutosAPie(km: number): number {
  return Math.max(1, Math.round((km / KM_POR_HORA_A_PIE) * 60));
}

/** Ruta a pie en Google Maps con las paradas como waypoints. */
function urlGoogleMaps(
  inicio: { lat: number; lon: number } | null,
  paradas: Parada[]
): string | null {
  const pts = puntosDeParadas(paradas);
  if (pts.length === 0) return null;
  const fmt = (p: { lat: number; lon: number }) => `${p.lat},${p.lon}`;
  const destino = pts[pts.length - 1]!;
  const intermedios = pts.slice(0, -1).map(fmt).join('|');
  const params = [
    'api=1',
    'travelmode=walking',
    `destination=${encodeURIComponent(fmt(destino))}`,
    inicio ? `origin=${encodeURIComponent(fmt(inicio))}` : '',
    intermedios ? `waypoints=${encodeURIComponent(intermedios)}` : '',
  ].filter(Boolean);
  return `https://www.google.com/maps/dir/?${params.join('&')}`;
}

// ---------------------------------------------------------------------
// Pasos de carga: cada paso se marca como hecho y el último queda girando
// hasta que llega la respuesta.
// ---------------------------------------------------------------------
function ProgresoAgente({ styles, colors }: { styles: AgenteStyles; colors: Palette['colors'] }) {
  const [paso, setPaso] = useState(0);
  const pulso = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const id = setInterval(
      () => setPaso((p) => Math.min(p + 1, PASOS_CARGA.length - 1)),
      1800
    );
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulso, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulso, { toValue: 0, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [pulso]);

  return (
    <View
      style={styles.progreso}
      accessibilityRole="progressbar"
      accessibilityLabel={t('agente.progresoA11y', { paso: t(PASOS_CARGA[paso] ?? 'agente.paso1') })}
      accessibilityLiveRegion="polite"
    >
      {PASOS_CARGA.map((clave, i) => {
        const texto = t(clave);
        const hecho = i < paso;
        const actual = i === paso;
        return (
          <View key={texto} style={[styles.pasoFila, i > paso && styles.pasoPendiente]}>
            <View style={[styles.pasoIcono, hecho && styles.pasoIconoHecho]}>
              {hecho ? (
                <Check size={13} color={colors.text.secondary} strokeWidth={3} />
              ) : actual ? (
                <ActivityIndicator size="small" color={colors.primary} />
              ) : null}
            </View>
            <Text style={[styles.pasoTexto, actual && styles.pasoTextoActual]}>{texto}</Text>
          </View>
        );
      })}

      {/* Esqueleto de las tarjetas que vienen */}
      <View style={styles.esqueletos}>
        {[0, 1, 2].map((i) => (
          <Animated.View
            key={i}
            style={[
              styles.esqueleto,
              { opacity: pulso.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0.9] }) },
            ]}
          >
            <View style={styles.esqThumb} />
            <View style={styles.esqLineas}>
              <View style={[styles.esqLinea, styles.esqLineaCorta]} />
              <View style={[styles.esqLinea, styles.esqLineaLarga]} />
              <View style={[styles.esqLinea, styles.esqLineaMedia]} />
            </View>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------
// Tarjeta de parada: entra deslizándose cuando el mapa la "dibuja".
// ---------------------------------------------------------------------
function ParadaCard({
  parada,
  ultima,
  activa,
  propiedad,
  onPress,
  onVerDetalle,
  styles,
  colors,
}: {
  parada: Parada;
  ultima: boolean;
  activa: boolean;
  /** Propiedad de la BD si el nombre de la parada se pudo resolver. */
  propiedad?: { id: string; foto: string | null };
  onPress: () => void;
  onVerDetalle: (id: string) => void;
  styles: AgenteStyles;
  colors: Palette['colors'];
}) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue: 1,
      damping: 16,
      stiffness: 140,
      useNativeDriver: true,
    }).start();
  }, [anim]);

  const p = parada;

  return (
    <Animated.View
      style={{
        opacity: anim,
        transform: [
          { translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [28, 0] }) },
          { scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.97, 1] }) },
        ],
      }}
    >
      <View style={styles.stepRow}>
        {/* Línea de tiempo */}
        <View style={styles.timeline}>
          <View style={[styles.dot, activa && styles.dotActive]}>
            <Text style={styles.dotText}>{p.orden}</Text>
          </View>
          {!ultima ? <View style={styles.line} /> : null}
        </View>

        <Pressable
          onPress={onPress}
          style={[styles.stepCard, activa && styles.stepCardActive]}
          accessibilityRole="button"
          accessibilityState={{ selected: activa }}
          accessibilityLabel={t('agente.parada', {
            orden: p.orden,
            hora: p.hora,
            nombre: p.nombre,
            cat: p.categoria ? `, ${etiquetaGusto(p.categoria)}` : '',
            cal: p.calificacion ? t('agente.calificacion', { n: p.calificacion }) : '',
          })}
          accessibilityHint={t('agente.resaltaHint')}
        >
          <ImagenConRespaldo
            uri={propiedad?.foto}
            id={propiedad?.id ?? p.nombre}
            tipo="lugar"
            style={styles.thumb}
          />
          <View style={styles.stepBody}>
            <View style={styles.stepTop}>
              <View style={styles.horaPill}>
                <Clock size={11} color={colors.primary} />
                <Text style={styles.horaText}>{p.hora}</Text>
              </View>
              {p.calificacion ? (
                <View style={styles.rating}>
                  <Star size={11} color={colors.tertiary} fill={colors.tertiary} />
                  <Text style={styles.ratingText}>{p.calificacion}</Text>
                </View>
              ) : null}
            </View>

            <Text style={styles.lugarNombre} numberOfLines={2}>
              {p.nombre}
            </Text>
            <Text style={styles.metaText} numberOfLines={1}>
              {p.categoria ? gustoConEmoji(p.categoria) : p.actividad}
            </Text>

            {propiedad ? (
              <Pressable
                style={styles.verDetalle}
                onPress={() => onVerDetalle(propiedad.id)}
                hitSlop={8}
                accessibilityRole="link"
                accessibilityLabel={t('agente.verDetalleDe', { nombre: p.nombre })}
              >
                <Text style={styles.verDetalleText}>{t('agente.verLugar')}</Text>
                <ChevronRight size={14} color={colors.primary} />
              </Pressable>
            ) : null}
          </View>
        </Pressable>
      </View>
    </Animated.View>
  );
}

/** Indicador "a pie" entre dos paradas, sobre la línea de tiempo. */
function Tramo({ km, styles, colors }: { km: number; styles: AgenteStyles; colors: Palette['colors'] }) {
  return (
    <View style={styles.tramo} accessibilityLabel={t('agente.tramoA11y', { min: minutosAPie(km), km })}>
      <View style={styles.tramoLinea} />
      <Footprints size={12} color={colors.text.tertiary} />
      <Text style={styles.tramoText}>
        {minutosAPie(km)} min · {km} km
      </Text>
    </View>
  );
}

export default function AgenteScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height: altoPantalla } = useWindowDimensions();
  const userId = useAuthStore((st) => st.usuario?.id_usuario);
  const styles = useThemedStyles(createAgenteStyles);
  const { palette } = useTheme();
  const colors = palette.colors;

  const { coords, status: locStatus, error: locError, retry: retryLocation } =
    useCurrentLocation();
  const { gustos, isLoading: cargandoGustos } = useGustos(userId);
  const guardarGustos = useSavePreferencias(userId);

  // ?plan=<id> abre un plan del historial; al generar otro, manda el nuevo.
  const { plan: idPlan } = useLocalSearchParams<{ plan?: string }>();
  const { data: historial } = useHistorialItinerarios();
  const guardado = useMemo(
    () => (idPlan ? historial?.find((h) => h.id === idPlan) : undefined),
    [historial, idPlan]
  );

  const generar = useGenerarItinerario();
  const resultado: ItinerarioResult | null = generar.data ?? guardado?.plan ?? null;
  const esGuardado = !generar.data && Boolean(guardado);

  // Gustos del plan en pantalla: pueden ser distintos de los del perfil.
  const [gustosPlan, setGustosPlan] = useState<string[] | null>(null);
  const gustosActuales = gustosPlan ?? (guardado?.gustos.length ? aGustos(guardado.gustos) : gustos);
  const [eligiendo, setEligiendo] = useState(false);

  const [revelados, setRevelados] = useState(0);
  const [activa, setActiva] = useState<number | null>(null);
  const [mapaGrande, setMapaGrande] = useState(false);
  const [notaAbierta, setNotaAbierta] = useState(false);
  const [lugar, setLugar] = useState<string | null>(null);

  const scrollRef = useRef<ScrollViewInstance>(null);
  const listaY = useRef(0);
  const cardsY = useRef<Record<number, number>>({});

  const total = resultado?.itinerario.length ?? 0;
  const fase: Fase = generar.isPending
    ? 'buscando'
    : resultado && revelados < total
      ? 'revelando'
      : resultado
        ? 'listo'
        : 'inicio';
  const sinUbicacion = locStatus === 'denied' || locStatus === 'error';

  // --- Nombre legible de la ubicación (en vez de coordenadas) ---
  useEffect(() => {
    if (!coords) return;
    let vivo = true;
    Location.reverseGeocodeAsync({ latitude: coords.lat, longitude: coords.lon })
      .then(([r]) => {
        if (!vivo || !r) return;
        const ciudad = r.city || r.subregion;
        let zona = r.district || r.street || r.name;
        // iOS a veces devuelve la ciudad también como zona ("Tulua, Tuluá").
        const plano = (t?: string | null) =>
          (t ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
        if (zona && plano(zona) === plano(ciudad)) zona = null;
        setLugar([zona, ciudad].filter(Boolean).join(', ') || null);
      })
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, [coords]);

  // --- Revelado sincronizado: mapa y listado avanzan juntos ---
  useEffect(() => {
    if (!resultado) return;
    setRevelados(0);
    setActiva(null);
    setNotaAbierta(false);
    cardsY.current = {};
    const n = resultado.itinerario.length;
    // Un plan del historial ya se vio armar: se muestra completo de una vez.
    if (esGuardado) {
      setRevelados(n);
      return;
    }
    let i = 0;
    let intervalo: ReturnType<typeof setInterval> | undefined;
    const arranque = setTimeout(() => {
      intervalo = setInterval(() => {
        i += 1;
        setRevelados(i);
        void Haptics.selectionAsync().catch(() => {});
        if (i >= n) {
          clearInterval(intervalo);
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        }
      }, PASO_MS);
    }, RETARDO_INICIAL_MS);
    return () => {
      clearTimeout(arranque);
      if (intervalo) clearInterval(intervalo);
    };
  }, [resultado, esGuardado]);

  // --- Alto del mapa: protagonista, con opción de ampliarlo ---
  const altoMapa = useRef(new Animated.Value(altoPantalla * 0.46)).current;
  useEffect(() => {
    Animated.timing(altoMapa, {
      toValue: altoPantalla * (mapaGrande ? 0.72 : 0.46),
      duration: 320,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [mapaGrande, altoPantalla, altoMapa]);

  // Índice nombre -> propiedad para foto y navegación al detalle.
  const { raw: todasPropiedades } = usePropiedadesView();
  const indicePorNombre = useMemo(() => {
    const m = new Map<string, { id: string; foto: string | null }>();
    for (const p of todasPropiedades) {
      m.set(normalizarNombre(p.nombre), {
        id: p.id_propiedad,
        foto: p.foto?.trim() ? p.foto.trim() : null,
      });
    }
    return m;
  }, [todasPropiedades]);

  const puntos = useMemo(
    () => (resultado ? puntosDeParadas(resultado.itinerario) : []),
    [resultado]
  );

  // «Ver otro plan» abre la ventana de gustos, que valida el mínimo por su cuenta.
  const puedePulsar =
    Boolean(coords) && !generar.isPending && (fase === 'listo' || gustos.length >= MIN_GUSTOS);

  const crearPlan = (elegidos: string[]) => {
    if (!coords || elegidos.length < MIN_GUSTOS) return;
    setGustosPlan(elegidos);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    setMapaGrande(false);
    setActiva(null);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
    generar.mutate({
      lat: coords.lat,
      lon: coords.lon,
      ciudad: CIUDAD,
      // El agente busca cada gusto de `categorias` por separado y reparte las
      // paradas entre ellos; `preferencias` alimenta el texto del plan.
      preferencias: elegidos,
      categorias: elegidos,
      tiempo_disponible_horas: HORAS_DISPONIBLES,
    });
  };

  const confirmarOtroPlan = (elegidos: string[], guardar: boolean) => {
    setEligiendo(false);
    if (guardar) guardarGustos.mutate(elegidos);
    crearPlan(elegidos);
  };

  // Al tocar un pin, resaltar y llevar el listado a esa tarjeta.
  const seleccionarDesdeMapa = useCallback((i: number) => {
    setActiva(i);
    const y = cardsY.current[i];
    if (typeof y === 'number') {
      scrollRef.current?.scrollTo({ y: Math.max(0, listaY.current + y - 12), animated: true });
    }
  }, []);

  const abrirEnMaps = () => {
    if (!resultado) return;
    const url = urlGoogleMaps(coords, resultado.itinerario);
    if (url) void Linking.openURL(url);
  };

  const compartir = () => {
    if (!resultado) return;
    const lineas = resultado.itinerario.map(
      (p) => `${p.orden}. ${p.hora} · ${p.nombre}${p.categoria ? ` (${etiquetaGusto(p.categoria)})` : ''}`
    );
    const url = urlGoogleMaps(coords, resultado.itinerario);
    void Share.share({
      message: [t('agente.miPlan'), '', ...lineas, ...(url ? ['', t('agente.ruta', { url })] : [])].join('\n'),
    });
  };

  const mensajeError = generar.isError
    ? generar.error instanceof AgentError
      ? generar.error.message
      : t('agente.error')
    : undefined;

  const agotados = resultado?.metricas.gustos_agotados ?? [];
  const resumen = resultado ? resumirItinerario(resultado) : null;
  const nota = resultado?.texto ? limpiarTexto(resultado.texto) : '';

  const etiquetaUbicacion =
    locStatus === 'granted' && coords
      ? lugar ?? t('agente.tuUbicacion')
      : sinUbicacion
        ? t('agente.sinUbicacion')
        : t('agente.ubicando');

  // ------------------------------------------------------------------
  // Contenido del panel según la fase
  // ------------------------------------------------------------------
  const contenidoInicio = (
    <>
      <Text style={styles.eyebrow}>{t('agente.eyebrow')}</Text>
      <Text style={styles.titulo} accessibilityRole="header">
        {t('agente.titulo')}
      </Text>
      <Text style={styles.subtitulo}>
        {t('agente.subtitulo')}
      </Text>

      {/* Gustos guardados (solo lectura: se eligieron antes) */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Heart size={16} color={colors.primary} />
          <Text style={styles.cardTitle}>{t('agente.basado')}</Text>
        </View>
        {cargandoGustos ? (
          <View style={styles.inline}>
            <ActivityIndicator color={colors.primary} />
            <Text style={styles.metaText}>{t('agente.cargandoGustos')}</Text>
          </View>
        ) : gustos.length >= MIN_GUSTOS ? (
          <View style={styles.chipsWrap}>
            {gustos.slice(0, CHIPS_VISIBLES).map((g) => (
              <View key={g} style={styles.chip}>
                <Text style={styles.chipText}>{gustoConEmoji(g)}</Text>
              </View>
            ))}
            {gustos.length > CHIPS_VISIBLES ? (
              <View style={[styles.chip, styles.chipMas]}>
                <Text style={styles.chipMasText}>+{gustos.length - CHIPS_VISIBLES}</Text>
              </View>
            ) : null}
          </View>
        ) : (
          <>
            <Text style={styles.metaText}>
              {gustos.length > 0
                ? t('agente.pocosGustos', { min: MIN_GUSTOS })
                : t('agente.sinGustos', { min: MIN_GUSTOS })}
            </Text>
            <Pressable
              style={styles.linkRow}
              onPress={() => router.push({ pathname: '/preferencias', params: { modo: 'editar' } } as never)}
              accessibilityRole="link"
            >
              <PenLine size={14} color={colors.primary} />
              <Text style={styles.linkText}>{t('agente.elegirGustos')}</Text>
            </Pressable>
          </>
        )}
      </View>

      {/* Cómo funciona */}
      <View style={styles.comoRow}>
        {[
          { Icono: Search, texto: t('agente.como1') },
          { Icono: Route, texto: t('agente.como2') },
          { Icono: Sparkles, texto: t('agente.como3') },
        ].map(({ Icono, texto }) => (
          <View key={texto} style={styles.comoItem}>
            <View style={styles.comoIcono}>
              <Icono size={18} color={colors.primary} />
            </View>
            <Text style={styles.comoTexto}>{texto}</Text>
          </View>
        ))}
      </View>

      {sinUbicacion ? (
        <View style={styles.errorCard} accessibilityRole="alert">
          <Text style={styles.errorText}>
            {locError ?? t('agente.errUbicacion')}
          </Text>
          <Pressable onPress={retryLocation} accessibilityRole="button" hitSlop={8}>
            <Text style={styles.linkText}>{t('comun.reintentar')}</Text>
          </Pressable>
        </View>
      ) : null}

      {mensajeError ? (
        <View style={styles.errorCard} accessibilityRole="alert">
          <Text style={styles.errorText}>{mensajeError}</Text>
        </View>
      ) : null}
    </>
  );

  const contenidoResultado =
    resultado && resumen ? (
      <>
        <Text style={styles.eyebrow}>
          {fase === 'revelando' ? t('agente.armandoRuta') : t('agente.itinerario')}
        </Text>
        <Text style={styles.titulo} accessibilityRole="header">
          {esGuardado
            ? t('agente.paradasN', { n: resumen.total })
            : t('agente.paradasHoy', { n: resumen.total })}
        </Text>

        {mensajeError ? (
          <View style={styles.errorCard} accessibilityRole="alert">
            <Text style={styles.errorText}>{mensajeError}</Text>
          </View>
        ) : null}

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Clock size={14} color={colors.primary} />
            <Text style={styles.statText}>
              {resumen.horaInicio} – {resumen.horaFin}
            </Text>
          </View>
          <View style={styles.stat}>
            <Footprints size={14} color={colors.primary} />
            <Text style={styles.statText}>{t('agente.kmRecorrido', { km: resumen.distanciaTotal })}</Text>
          </View>
        </View>

        {total === 0 ? (
          <Text style={styles.subtitulo}>{t('agente.sinLugares')}</Text>
        ) : null}

        {agotados.length > 0 ? (
          <View style={styles.avisoCard}>
            <Text style={styles.avisoText}>
              {t('agente.gustosAgotados', { gustos: agotados.map(etiquetaGusto).join(', ') })}
            </Text>
          </View>
        ) : null}

        <View
          onLayout={(e) => {
            listaY.current = e.nativeEvent.layout.y;
          }}
        >
          {resultado.itinerario.slice(0, revelados).map((p, i) => {
            const siguiente = resultado.itinerario[i + 1];
            const kmSiguiente = siguiente?.distancia_desde_anterior_km;
            return (
              <View
                key={`${p.orden}-${p.nombre}`}
                onLayout={(e) => {
                  cardsY.current[i] = e.nativeEvent.layout.y;
                }}
              >
                <ParadaCard
                  parada={p}
                  ultima={i === total - 1}
                  activa={activa === i}
                  propiedad={indicePorNombre.get(normalizarNombre(p.nombre))}
                  onPress={() => setActiva((prev) => (prev === i ? null : i))}
                  onVerDetalle={(id) => router.push(`/place/${id}`)}
                  styles={styles}
                  colors={colors}
                />
                {i + 1 < revelados && typeof kmSiguiente === 'number' ? (
                  <Tramo km={kmSiguiente} styles={styles} colors={colors} />
                ) : i < total - 1 ? (
                  <View style={styles.tramoVacio} />
                ) : null}
              </View>
            );
          })}
        </View>

        {fase === 'listo' ? (
          <>
            {nota ? (
              <Pressable
                style={styles.nota}
                onPress={() => setNotaAbierta((v) => !v)}
                accessibilityRole="button"
                accessibilityState={{ expanded: notaAbierta }}
                accessibilityHint={notaAbierta ? t('agente.contraeNota') : t('agente.muestraNota')}
              >
                <View style={styles.cardHeader}>
                  <Sparkles size={16} color={colors.primary} />
                  <Text style={styles.cardTitle}>{t('agente.consejo')}</Text>
                </View>
                <Text style={styles.notaTexto} numberOfLines={notaAbierta ? undefined : 4}>
                  {nota}
                </Text>
                <Text style={styles.linkText}>{notaAbierta ? t('agente.verMenos') : t('agente.leerMas')}</Text>
              </Pressable>
            ) : null}

            <View style={styles.accionesRow}>
              {puntos.length > 0 ? (
                <Pressable style={styles.accion} onPress={abrirEnMaps} accessibilityRole="button">
                  <Navigation size={16} color={colors.primary} />
                  <Text style={styles.accionText}>{t('agente.abrirMaps')}</Text>
                </Pressable>
              ) : null}
              <Pressable style={styles.accion} onPress={compartir} accessibilityRole="button">
                <Share2 size={16} color={colors.primary} />
                <Text style={styles.accionText}>{t('comun.compartir')}</Text>
              </Pressable>
            </View>
          </>
        ) : null}
      </>
    ) : null;

  return (
    <View style={styles.container}>
      {/* ---------- Mapa protagonista ---------- */}
      <Animated.View style={{ height: altoMapa }}>
        <MapaItinerario
          inicio={coords}
          puntos={puntos}
          revelados={fase === 'buscando' ? 0 : revelados}
          buscando={fase === 'buscando'}
          activa={activa}
          onSelectParada={seleccionarDesdeMapa}
          style={StyleSheet.absoluteFill}
        />

        {/* Barra flotante */}
        <View style={[styles.topBar, { top: insets.top + 8 }]} pointerEvents="box-none">
          <Pressable
            onPress={() => router.back()}
            style={styles.botonFlotante}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={t('comun.volver')}
          >
            <ChevronLeft size={22} color={colors.text.primary} />
          </Pressable>

          <Pressable
            style={styles.ubicacionPill}
            onPress={sinUbicacion ? retryLocation : undefined}
            disabled={!sinUbicacion}
            accessibilityRole={sinUbicacion ? 'button' : 'text'}
            accessibilityLabel={t('agente.ubicacionA11y', { lugar: etiquetaUbicacion })}
          >
            <MapPin size={14} color={sinUbicacion ? colors.dangerSoft : colors.primary} />
            <Text style={styles.ubicacionText} numberOfLines={1}>
              {etiquetaUbicacion}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setMapaGrande((v) => !v)}
            style={styles.botonFlotante}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={mapaGrande ? t('agente.reducirMapa') : t('agente.ampliarMapa')}
          >
            {mapaGrande ? (
              <Minimize2 size={18} color={colors.text.primary} />
            ) : (
              <Maximize2 size={18} color={colors.text.primary} />
            )}
          </Pressable>
        </View>
      </Animated.View>

      {/* ---------- Panel inferior ---------- */}
      <View style={styles.panel}>
        <View style={styles.handle} />
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 110 }]}
          onContentSizeChange={() => {
            // Mientras se arma la ruta, el listado sigue a la última parada.
            if (fase === 'revelando' && revelados > 2) {
              scrollRef.current?.scrollToEnd({ animated: true });
            }
          }}
        >
          {fase === 'buscando' ? (
            <>
              <Text style={styles.eyebrow}>{t('agente.eyebrow')}</Text>
              <Text style={styles.titulo} accessibilityRole="header">
                {t('agente.armando')}
              </Text>
              <ProgresoAgente styles={styles} colors={colors} />
            </>
          ) : fase === 'inicio' ? (
            contenidoInicio
          ) : (
            contenidoResultado
          )}
        </ScrollView>

        {/* CTA fijo */}
        {fase === 'inicio' || fase === 'listo' ? (
          <View style={[styles.ctaWrap, { paddingBottom: insets.bottom + 12 }]}>
            <Pressable
              onPress={() => (fase === 'listo' ? setEligiendo(true) : crearPlan(gustos))}
              disabled={!puedePulsar}
              style={({ pressed }) => [
                fase === 'listo' ? styles.ctaSecundario : styles.cta,
                !puedePulsar && styles.ctaDisabled,
                pressed && styles.ctaPressed,
              ]}
              accessibilityRole="button"
              accessibilityState={{ disabled: !puedePulsar }}
            >
              {fase === 'listo' ? (
                <RotateCcw size={18} color={colors.primary} />
              ) : (
                <Sparkles size={18} color={colors.text.secondary} />
              )}
              <Text style={fase === 'listo' ? styles.ctaSecundarioText : styles.ctaText}>
                {fase === 'listo'
                  ? t('agente.verOtro')
                  : !coords
                    ? t('agente.esperandoUbicacion')
                    : t('agente.crear')}
              </Text>
            </Pressable>
          </View>
        ) : null}
      </View>

      {eligiendo ? (
        <OtroPlanModal
          iniciales={gustosActuales}
          guardados={gustos}
          onClose={() => setEligiendo(false)}
          onConfirmar={confirmarOtroPlan}
        />
      ) : null}
    </View>
  );
}

const createAgenteStyles = (p: Palette) => {
  const c = p.colors;
  const sombra = {
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  } as const;

  return StyleSheet.create({
    container: { flex: 1, backgroundColor: c.background },

    // Barra flotante sobre el mapa
    topBar: {
      position: 'absolute',
      left: 16,
      right: 16,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    botonFlotante: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: c.surface,
      alignItems: 'center',
      justifyContent: 'center',
      ...sombra,
    },
    ubicacionPill: {
      flex: 1,
      minHeight: 44,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingHorizontal: 14,
      borderRadius: 22,
      backgroundColor: c.surface,
      ...sombra,
    },
    ubicacionText: { color: c.text.primary, fontSize: 13, fontWeight: '600', flexShrink: 1 },

    // Panel inferior que se monta sobre el mapa
    panel: {
      flex: 1,
      marginTop: -24,
      backgroundColor: c.background,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: -4 },
      elevation: 8,
    },
    handle: {
      alignSelf: 'center',
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: c.borderTint,
      marginTop: 10,
      marginBottom: 6,
    },
    scroll: { paddingHorizontal: 20, paddingTop: 12 },

    eyebrow: {
      color: c.primary,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 1.2,
      marginBottom: 6,
    },
    titulo: { color: c.text.primary, fontSize: 22, fontWeight: '800', lineHeight: 28 },
    subtitulo: {
      color: c.text.tertiary,
      fontSize: 14,
      lineHeight: 20,
      marginTop: 6,
      marginBottom: 18,
    },

    // Tarjetas genéricas
    card: {
      backgroundColor: c.cardTint,
      borderWidth: 1,
      borderColor: c.cardBorder,
      borderRadius: 20,
      padding: 16,
      marginBottom: 18,
    },
    cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
    cardTitle: { color: c.text.primary, fontSize: 15, fontWeight: '700' },
    inline: { flexDirection: 'row', alignItems: 'center', gap: 10 },

    chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: {
      paddingVertical: 7,
      paddingHorizontal: 12,
      borderRadius: 999,
      backgroundColor: c.surfaceTintActive,
    },
    chipText: { color: c.primary, fontSize: 13, fontWeight: '600' },
    chipMas: { backgroundColor: c.surfaceTintStrong },
    chipMasText: { color: c.text.tertiary, fontSize: 13, fontWeight: '700' },

    linkRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10, minHeight: 32 },
    linkText: { color: c.primary, fontSize: 13, fontWeight: '700', marginTop: 4 },

    comoRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
    comoItem: { flex: 1, alignItems: 'center', gap: 8 },
    comoIcono: {
      width: 44,
      height: 44,
      borderRadius: 14,
      backgroundColor: c.iconBoxTint,
      alignItems: 'center',
      justifyContent: 'center',
    },
    comoTexto: { color: c.text.tertiary, fontSize: 12, textAlign: 'center' },

    errorCard: {
      backgroundColor: c.dangerTint,
      borderWidth: 1,
      borderColor: c.dangerBorder,
      borderRadius: 16,
      padding: 14,
      gap: 4,
      marginBottom: 16,
    },
    errorText: { color: c.dangerSoft, fontSize: 13, lineHeight: 18 },

    avisoCard: {
      backgroundColor: c.iconBoxTint,
      borderRadius: 16,
      padding: 14,
      marginBottom: 16,
    },
    avisoText: { color: c.text.primary, fontSize: 13, lineHeight: 18 },

    // Progreso
    progreso: { marginTop: 18, gap: 12 },
    pasoFila: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    pasoPendiente: { opacity: 0.4 },
    pasoIcono: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: c.borderTint,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pasoIconoHecho: { backgroundColor: c.primary, borderColor: c.primary },
    pasoTexto: { color: c.text.tertiary, fontSize: 14 },
    pasoTextoActual: { color: c.text.primary, fontWeight: '700' },
    esqueletos: { marginTop: 14, gap: 12 },
    esqueleto: {
      flexDirection: 'row',
      gap: 12,
      padding: 12,
      borderRadius: 18,
      backgroundColor: c.surfaceTint,
    },
    esqThumb: { width: 64, height: 64, borderRadius: 14, backgroundColor: c.surfaceTintStrong },
    esqLineas: { flex: 1, gap: 8, justifyContent: 'center' },
    esqLinea: { height: 10, borderRadius: 5, backgroundColor: c.surfaceTintStrong },
    esqLineaCorta: { width: '40%' },
    esqLineaLarga: { width: '75%' },
    esqLineaMedia: { width: '55%' },

    // Resumen
    statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10, marginBottom: 18 },
    stat: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingVertical: 6,
      paddingHorizontal: 10,
      borderRadius: 999,
      backgroundColor: c.surfaceTintActive,
    },
    statText: { color: c.text.primary, fontSize: 12, fontWeight: '600', fontVariant: ['tabular-nums'] },

    // Línea de tiempo
    stepRow: { flexDirection: 'row', gap: 12 },
    timeline: { alignItems: 'center', width: 30 },
    dot: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: c.primary,
      borderWidth: 3,
      borderColor: c.background,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 14,
    },
    dotActive: { backgroundColor: c.secondary, transform: [{ scale: 1.12 }] },
    dotText: { color: c.text.secondary, fontWeight: '800', fontSize: 12 },
    line: { width: 2, flex: 1, backgroundColor: c.borderTint, marginTop: 2 },
    stepCard: {
      flex: 1,
      flexDirection: 'row',
      gap: 12,
      backgroundColor: c.cardTint,
      borderWidth: 1,
      borderColor: c.cardBorder,
      borderRadius: 18,
      padding: 10,
    },
    stepCardActive: {
      backgroundColor: c.surfaceTintActive,
      borderColor: c.secondary,
    },
    thumb: { width: 76, height: 76, borderRadius: 14 },
    stepBody: { flex: 1, gap: 3 },
    stepTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    horaPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: c.surfaceTintActive,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 999,
    },
    horaText: { color: c.primary, fontSize: 12, fontWeight: '700', fontVariant: ['tabular-nums'] },
    rating: { flexDirection: 'row', alignItems: 'center', gap: 3 },
    ratingText: { color: c.text.primary, fontSize: 12, fontWeight: '700' },
    lugarNombre: { color: c.text.primary, fontSize: 15, fontWeight: '700', lineHeight: 20 },
    metaText: { color: c.text.tertiary, fontSize: 12, lineHeight: 17 },
    verDetalle: { flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 2, alignSelf: 'flex-start' },
    verDetalleText: { color: c.primary, fontSize: 13, fontWeight: '700' },

    // Tramo a pie entre paradas (continúa la línea de tiempo)
    tramo: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 34 },
    tramoLinea: {
      width: 2,
      alignSelf: 'stretch',
      backgroundColor: c.borderTint,
      marginLeft: 14,
      marginRight: 20,
    },
    tramoText: { color: c.text.tertiary, fontSize: 11, fontVariant: ['tabular-nums'] },
    tramoVacio: { height: 12 },

    // Nota del agente y acciones
    nota: {
      marginTop: 18,
      backgroundColor: c.iconBoxTint,
      borderRadius: 20,
      padding: 16,
    },
    notaTexto: { color: c.text.primary, fontSize: 14, lineHeight: 21 },
    accionesRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
    accion: {
      flex: 1,
      minHeight: 48,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: c.borderTint,
      backgroundColor: c.surface,
    },
    accionText: { color: c.text.primary, fontSize: 14, fontWeight: '700' },

    // CTA fijo
    ctaWrap: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      paddingHorizontal: 20,
      paddingTop: 12,
      backgroundColor: c.background,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: c.borderTint,
    },
    cta: {
      minHeight: 54,
      borderRadius: 18,
      backgroundColor: c.primary,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    ctaText: { color: c.text.secondary, fontSize: 16, fontWeight: '800' },
    ctaSecundario: {
      minHeight: 54,
      borderRadius: 18,
      borderWidth: 1.5,
      borderColor: c.primary,
      backgroundColor: c.background,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    ctaSecundarioText: { color: c.primary, fontSize: 16, fontWeight: '800' },
    ctaDisabled: { opacity: 0.45 },
    ctaPressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
  });
};

type AgenteStyles = ReturnType<typeof createAgenteStyles>;
