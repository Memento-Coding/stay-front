import { useRef } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  Linking,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Text, Button, Skeleton } from '@stay/ui';
import type { ScrollViewInstance } from 'react-native';
import { createPlaceDetailStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Star, MessageSquare, Share2 } from 'lucide-react-native';
import MapPreview from '../../components/MapPreview';
import { ImagenConRespaldo, esFotoReferencia } from '../../components/ImagenConRespaldo';
import { FormularioCalificacion, ListaResenas } from '../../components/Resenas';
import { usePlaceDetailView } from '../../hooks/usePlaceDetailView';
import { useResenasPropiedad } from '../../hooks/useCalificar';
import { useAuthStore } from '@stay/store';
import { compartirEnStay } from '../../utils/compartir';
import { t } from '@stay/i18n';

// Todo el catálogo es de Tuluá; se añade para que el buscador de mapas acierte.
const CIUDAD = 'Tuluá, Valle del Cauca';

export default function PlaceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const placeDetailStyles = useThemedStyles(createPlaceDetailStyles);
  const { palette } = useTheme();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const resenasY = useRef(0);

  // Abierto desde un enlace compartido no hay pantalla previa: volver al home.
  const volver = () => (router.canGoBack() ? router.back() : router.replace('/(tabs)/home' as never));

  const { propiedad, reviewCount, averageRating, isLoading, isError, refetch } = usePlaceDetailView(id);
  const resenas = useResenasPropiedad(id);
  const miId = useAuthStore((st) => st.usuario?.id_usuario);
  const mia = resenas.resenas.find((r) => r.id_cliente === miId);

  if (isLoading) {
    return (
      <View
        style={placeDetailStyles.container}
        accessible
        accessibilityLabel={t('lugar.cargando')}
        accessibilityRole="progressbar"
      >
        <Skeleton height={260} radius={0} />
        <View style={placeDetailStyles.loadingContent}>
          <Skeleton height={14} width="30%" />
          <Skeleton height={26} width="75%" />
          <Skeleton height={14} width="45%" />
          <Skeleton height={100} width="100%" />
          <Skeleton height={120} width="100%" />
        </View>
      </View>
    );
  }

  if (isError || !propiedad) {
    return (
      <SafeAreaView style={[placeDetailStyles.container, placeDetailStyles.centerState]}>
        <Text style={placeDetailStyles.placeTitle} accessibilityRole="header">
          {t('lugar.noDisponible')}
        </Text>
        <Text style={placeDetailStyles.stateMessage}>
          {isError ? t('lugar.errCargar') : t('lugar.noEncontrado')}
        </Text>
        {isError ? <Button onPress={() => refetch()}>{t('comun.reintentarMayus')}</Button> : null}
        <Button onPress={volver}>{t('comun.volverMayus')}</Button>
      </SafeAreaView>
    );
  }

  const abrirMapa = () => {
    const q = encodeURIComponent(`${propiedad.direccion}, ${CIUDAD}`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${q}`).catch(() => undefined);
  };

  const compartir = () => {
    compartirEnStay({
      tipo: 'lugar',
      id: propiedad.id_propiedad,
      nombre: propiedad.nombre,
      detalle: `${propiedad.direccion}, ${CIUDAD}`,
    });
  };

  const valoracion = reviewCount > 0 ? t('comun.valoracion', { prom: averageRating.toFixed(1), n: reviewCount }) : t('comun.sinResenasTodavia');

  return (
    <KeyboardAvoidingView style={placeDetailStyles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={placeDetailStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View>
          <ImagenConRespaldo
            uri={propiedad.foto}
            id={propiedad.id_propiedad}
            tipo="lugar"
            style={placeDetailStyles.heroImage}
            accessibilityLabel={t('comun.fotoDe', { nombre: propiedad.nombre })}
          />
          {esFotoReferencia(propiedad.foto) ? (
            <View style={placeDetailStyles.heroAviso} testID="foto-referencia">
              <Text style={placeDetailStyles.heroAvisoTexto}>{t('comun.fotoReferencia')}</Text>
            </View>
          ) : null}
          <SafeAreaView style={placeDetailStyles.heroOverlay} edges={['top']}>
            <Pressable
              style={placeDetailStyles.heroButton}
              onPress={volver}
              hitSlop={4}
              accessibilityRole="button"
              accessibilityLabel={t('comun.volver')}
            >
              <ChevronLeft size={22} color={palette.colors.text.primary} />
            </Pressable>
          </SafeAreaView>
        </View>

        <View style={placeDetailStyles.content}>
          <View style={placeDetailStyles.badgesRow}>
            <View style={placeDetailStyles.badge}>
              <Text style={placeDetailStyles.badgeText}>{t('lugar.alojamiento')}</Text>
            </View>
            {propiedad.nit ? (
              <View style={placeDetailStyles.badgeOutline}>
                <Text style={placeDetailStyles.badgeOutlineText}>NIT {propiedad.nit}</Text>
              </View>
            ) : null}
          </View>

          <Text style={placeDetailStyles.placeTitle} accessibilityRole="header">
            {propiedad.nombre}
          </Text>

          <View style={placeDetailStyles.metaRow} accessible accessibilityLabel={valoracion}>
            <Star size={14} color={palette.colors.secondary} fill={palette.colors.secondary} />
            <Text style={placeDetailStyles.ratingText}>{reviewCount > 0 ? averageRating.toFixed(1) : '—'}</Text>
            <View style={placeDetailStyles.metaDot} />
            <Text style={placeDetailStyles.metaText}>
              {t(reviewCount === 1 ? 'comun.resena' : 'comun.resenas', { n: reviewCount })}
            </Text>
          </View>

          {/* «Guardar» y «Agregar a mi viaje» se retiraron: no hay backend que los respalde. */}
          <View style={placeDetailStyles.tabsRow}>
            <Pressable
              style={placeDetailStyles.tabItem}
              onPress={() => scrollRef.current?.scrollTo({ y: resenasY.current, animated: true })}
              accessibilityRole="button"
              accessibilityLabel={t('lugar.irOpiniones')}
            >
              <MessageSquare size={20} color={palette.colors.text.tertiary} />
              <Text style={placeDetailStyles.tabItemText}>{t('lugar.opiniones')}</Text>
            </Pressable>
            <Pressable
              style={placeDetailStyles.tabItem}
              onPress={compartir}
              accessibilityRole="button"
              accessibilityLabel={t('comun.compartirNombre', { nombre: propiedad.nombre })}
            >
              <Share2 size={20} color={palette.colors.text.tertiary} />
              <Text style={placeDetailStyles.tabItemText}>{t('comun.compartir')}</Text>
            </Pressable>
          </View>

          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle} accessibilityRole="header">
              {t('lugar.descripcion')}
            </Text>
            <Text style={placeDetailStyles.descriptionText}>
              {propiedad.descripcion?.trim() || t('lugar.sinDescripcion')}
            </Text>
          </View>

          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle} accessibilityRole="header">
              {t('lugar.ubicacion')}
            </Text>
            <MapPreview address={propiedad.direccion} city={CIUDAD} linkText={t('lugar.verMapa')} onPressLink={abrirMapa} />
          </View>

          <View
            style={placeDetailStyles.section}
            onLayout={(e) => {
              resenasY.current = e.nativeEvent.layout.y;
            }}
          >
            <Text style={placeDetailStyles.sectionTitle} accessibilityRole="header">
              {t('lugar.resenas')}
            </Text>
            {resenas.isLoading ? (
              <ActivityIndicator color={palette.colors.primary} accessibilityLabel={t('comun.cargandoResenas')} />
            ) : resenas.isError ? (
              <Pressable onPress={() => resenas.refetch()} accessibilityRole="button" hitSlop={10}>
                <Text style={placeDetailStyles.descriptionText}>{t('comun.errResenas')}</Text>
              </Pressable>
            ) : (
              <ListaResenas resenas={resenas.resenas} vacio={t('lugar.sinResenas')} />
            )}
            {!resenas.isLoading ? (
              <FormularioCalificacion
                objetivo={{ tipo: 'lugar', id: propiedad.id_propiedad, idPropietario: propiedad.id_propietario }}
                existente={mia}
              />
            ) : null}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
