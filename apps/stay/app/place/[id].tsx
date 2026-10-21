import {
  View,
  Image,
  ScrollView,
  Pressable,
  ActivityIndicator,
  type ImageSourcePropType,
} from 'react-native';
import { Text, Button } from '@stay/ui';
import { createPlaceDetailStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ChevronLeft,
  Heart,
  Star,
  MessageSquare,
  Bookmark,
  Share2,
  Plus,
} from 'lucide-react-native';
import MapPreview from '../../components/MapPreview';
import { usePlaceDetailView } from '../../hooks/usePlaceDetailView';

const FALLBACK_HERO: ImageSourcePropType = {
  uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
};
const MAP_IMAGE: ImageSourcePropType = {
  uri: 'https://maps.googleapis.com/maps/api/staticmap?center=4.6482837,-74.2478931&zoom=13&size=600x300&maptype=roadmap',
};

export default function PlaceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const placeDetailStyles = useThemedStyles(createPlaceDetailStyles);
  const { palette } = useTheme();

  const {
    propiedad,
    reviews,
    reviewCount,
    averageRating,
    isLoading,
    isError,
  } = usePlaceDetailView(id);

  // Carga inicial.
  if (isLoading) {
    return (
      <View style={[placeDetailStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={palette.colors.primary} />
      </View>
    );
  }

  // Error o propiedad inexistente: no rompemos, mostramos aviso + volver.
  if (isError || !propiedad) {
    return (
      <SafeAreaView style={[placeDetailStyles.container, { justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 }]}>
        <Text style={placeDetailStyles.placeTitle}>Propiedad no disponible</Text>
        <Text style={{ color: palette.colors.text.tertiary, textAlign: 'center', marginBottom: 16 }}>
          {isError
            ? 'No pudimos cargar esta propiedad.'
            : 'No encontramos la propiedad solicitada.'}
        </Text>
        <Button onPress={() => router.back()}>VOLVER</Button>
      </SafeAreaView>
    );
  }

  const heroImage: ImageSourcePropType = propiedad.foto
    ? { uri: propiedad.foto }
    : FALLBACK_HERO;

  return (
    <View style={placeDetailStyles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={placeDetailStyles.scrollContent}
      >
        {/* Hero Image */}
        <View>
          <Image source={heroImage} style={placeDetailStyles.heroImage} resizeMode="cover" />
          <SafeAreaView style={placeDetailStyles.heroOverlay} edges={['top']}>
            <Pressable style={placeDetailStyles.heroButton} onPress={() => router.back()}>
              <ChevronLeft size={22} color={palette.colors.text.primary} />
            </Pressable>
            <Pressable style={placeDetailStyles.heroButton}>
              <Heart size={20} color={palette.colors.text.primary} />
            </Pressable>
          </SafeAreaView>
        </View>

        {/* Content */}
        <View style={placeDetailStyles.content}>
          {/* Badges */}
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

          {/* Title */}
          <Text style={placeDetailStyles.placeTitle}>{propiedad.nombre}</Text>

          {/* Meta row: rating, reviews */}
          <View style={placeDetailStyles.metaRow}>
            <Star size={14} color={palette.colors.secondary} fill={palette.colors.secondary} />
            <Text style={placeDetailStyles.ratingText}>
              {averageRating > 0 ? averageRating.toFixed(1) : '—'}
            </Text>
            <View style={placeDetailStyles.metaDot} />
            <Text style={placeDetailStyles.metaText}>{reviewCount} reseñas</Text>
          </View>

          {/* Action tabs: Opiniones, Guardar, Compartir */}
          <View style={placeDetailStyles.tabsRow}>
            <Pressable style={placeDetailStyles.tabItem}>
              <MessageSquare size={20} color={palette.colors.text.tertiary} />
              <Text style={placeDetailStyles.tabItemText}>Opiniones</Text>
            </Pressable>
            <Pressable style={placeDetailStyles.tabItem}>
              <Bookmark size={20} color={palette.colors.text.tertiary} />
              <Text style={placeDetailStyles.tabItemText}>Guardar</Text>
            </Pressable>
            <Pressable style={placeDetailStyles.tabItem}>
              <Share2 size={20} color={palette.colors.text.tertiary} />
              <Text style={placeDetailStyles.tabItemText}>Compartir</Text>
            </Pressable>
          </View>

          {/* Description */}
          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle}>Descripción</Text>
            <Text style={placeDetailStyles.descriptionText}>
              {propiedad.descripcion ?? 'Sin descripción disponible.'}
            </Text>
          </View>

          {/* Map / Ubicación */}
          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle}>Ubicación</Text>
            <MapPreview
              mapImage={MAP_IMAGE}
              address={propiedad.direccion}
              city=""
              linkText="VER EN MAPA"
            />
          </View>

          {/* Reseñas */}
          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle}>Reseñas</Text>
            {reviews.length === 0 ? (
              <Text style={placeDetailStyles.descriptionText}>
                Aún no hay reseñas para esta propiedad.
              </Text>
            ) : (
              reviews.map((review) => (
                <View key={review.id_calificacion} style={placeDetailStyles.infoRow}>
                  <View style={placeDetailStyles.infoRowIcon}>
                    <Star size={18} color={palette.colors.secondary} fill={palette.colors.secondary} />
                  </View>
                  <View style={placeDetailStyles.infoRowContent}>
                    <Text style={placeDetailStyles.infoRowLabel}>
                      {review.cantidad_estrellas} / 5 estrellas
                    </Text>
                    <Text style={placeDetailStyles.infoRowValue}>
                      {review.comentario ?? 'Sin comentario'}
                    </Text>
                  </View>
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>

      {/* Sticky CTA Button */}
      <View style={placeDetailStyles.ctaContainer}>
        <Button onPress={() => {}} icon={Plus} style={placeDetailStyles.ctaButton}>
          AGREGAR A MI VIAJE
        </Button>
      </View>
    </View>
  );
}
