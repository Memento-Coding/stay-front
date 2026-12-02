import { useRef } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  Linking,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Text, Button, Skeleton } from '@stay/ui';
import type { ScrollViewInstance } from 'react-native';
import { createPlaceDetailStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Star, MessageSquare, Share2 } from 'lucide-react-native';
import MapPreview from '../../components/MapPreview';
import { ImagenConRespaldo } from '../../components/ImagenConRespaldo';
import { FormularioCalificacion, ListaResenas } from '../../components/Resenas';
import { usePlaceDetailView } from '../../hooks/usePlaceDetailView';
import { compartirEnStay } from '../../utils/compartir';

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

  const { propiedad, reviews, reviewCount, averageRating, isLoading, isError, refetch } = usePlaceDetailView(id);

  if (isLoading) {
    return (
      <View
        style={placeDetailStyles.container}
        accessible
        accessibilityLabel="Cargando el lugar"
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
          Lugar no disponible
        </Text>
        <Text style={placeDetailStyles.stateMessage}>
          {isError ? 'No pudimos cargar este lugar.' : 'No encontramos el lugar solicitado.'}
        </Text>
        {isError ? <Button onPress={() => refetch()}>REINTENTAR</Button> : null}
        <Button onPress={volver}>VOLVER</Button>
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

  const valoracion = reviewCount > 0 ? `${averageRating.toFixed(1)} de 5, ${reviewCount} reseñas` : 'Sin reseñas todavía';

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
            accessibilityLabel={`Foto de ${propiedad.nombre}`}
          />
          <SafeAreaView style={placeDetailStyles.heroOverlay} edges={['top']}>
            <Pressable
              style={placeDetailStyles.heroButton}
              onPress={volver}
              hitSlop={4}
              accessibilityRole="button"
              accessibilityLabel="Volver"
            >
              <ChevronLeft size={22} color={palette.colors.text.primary} />
            </Pressable>
          </SafeAreaView>
        </View>

        <View style={placeDetailStyles.content}>
          <View style={placeDetailStyles.badgesRow}>
            <View style={placeDetailStyles.badge}>
              <Text style={placeDetailStyles.badgeText}>ALOJAMIENTO</Text>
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
              {reviewCount} {reviewCount === 1 ? 'reseña' : 'reseñas'}
            </Text>
          </View>

          {/* «Guardar» y «Agregar a mi viaje» se retiraron: no hay backend que los respalde. */}
          <View style={placeDetailStyles.tabsRow}>
            <Pressable
              style={placeDetailStyles.tabItem}
              onPress={() => scrollRef.current?.scrollTo({ y: resenasY.current, animated: true })}
              accessibilityRole="button"
              accessibilityLabel="Ir a las opiniones"
            >
              <MessageSquare size={20} color={palette.colors.text.tertiary} />
              <Text style={placeDetailStyles.tabItemText}>Opiniones</Text>
            </Pressable>
            <Pressable
              style={placeDetailStyles.tabItem}
              onPress={compartir}
              accessibilityRole="button"
              accessibilityLabel={`Compartir ${propiedad.nombre}`}
            >
              <Share2 size={20} color={palette.colors.text.tertiary} />
              <Text style={placeDetailStyles.tabItemText}>Compartir</Text>
            </Pressable>
          </View>

          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle} accessibilityRole="header">
              Descripción
            </Text>
            <Text style={placeDetailStyles.descriptionText}>
              {propiedad.descripcion?.trim() || 'Sin descripción disponible.'}
            </Text>
          </View>

          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle} accessibilityRole="header">
              Ubicación
            </Text>
            <MapPreview address={propiedad.direccion} city={CIUDAD} linkText="VER EN MAPA" onPressLink={abrirMapa} />
          </View>

          <View
            style={placeDetailStyles.section}
            onLayout={(e) => {
              resenasY.current = e.nativeEvent.layout.y;
            }}
          >
            <Text style={placeDetailStyles.sectionTitle} accessibilityRole="header">
              Reseñas
            </Text>
            <ListaResenas
              resenas={reviews}
              vacio={
                reviewCount > 0
                  ? `Este lugar tiene ${reviewCount} ${reviewCount === 1 ? 'reseña' : 'reseñas'}, pero el sistema aún no permite leer su texto.`
                  : 'Aún no hay reseñas para este lugar. ¡Sé el primero!'
              }
            />
            <FormularioCalificacion
              objetivo={{ tipo: 'lugar', id: propiedad.id_propiedad, idPropietario: propiedad.id_propietario }}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
