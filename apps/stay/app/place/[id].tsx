import { View, Image, ScrollView, Pressable } from 'react-native';
import { Text, Button } from '@stay/ui';
import { placeDetailStyles } from '@stay/styles';
import { colors } from '@stay/styles';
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
import InfoRow from '../../components/InfoRow';
import MapPreview from '../../components/MapPreview';
import SimilarPlaceCard from '../../components/SimilarPlaceCard';
import { getPlaceById } from '../../utils/place/mockData';

export default function PlaceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const place = getPlaceById(id ?? 'place-1');

  if (!place) return null;

  return (
    <View style={placeDetailStyles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={placeDetailStyles.scrollContent}
      >
        {/* Hero Image */}
        <View>
          <Image source={place.heroImage} style={placeDetailStyles.heroImage} resizeMode="cover" />
          <SafeAreaView style={placeDetailStyles.heroOverlay} edges={['top']}>
            <Pressable style={placeDetailStyles.heroButton} onPress={() => router.back()}>
              <ChevronLeft size={22} color={colors.text.primary} />
            </Pressable>
            <Pressable style={placeDetailStyles.heroButton}>
              <Heart size={20} color={colors.text.primary} />
            </Pressable>
          </SafeAreaView>
        </View>

        {/* Content */}
        <View style={placeDetailStyles.content}>
          {/* Badges */}
          <View style={placeDetailStyles.badgesRow}>
            <View style={placeDetailStyles.badge}>
              <Text style={placeDetailStyles.badgeText}>{place.category}</Text>
            </View>
            <View style={placeDetailStyles.badgeOutline}>
              <Text style={placeDetailStyles.badgeOutlineText}>{place.priceRange}</Text>
            </View>
          </View>

          {/* Title */}
          <Text style={placeDetailStyles.placeTitle}>{place.name}</Text>

          {/* Meta row: rating, reviews, distance */}
          <View style={placeDetailStyles.metaRow}>
            <Star size={14} color={colors.secondary} fill={colors.secondary} />
            <Text style={placeDetailStyles.ratingText}>{place.rating}</Text>
            <View style={placeDetailStyles.metaDot} />
            <Text style={placeDetailStyles.metaText}>{place.reviewCount} reseñas</Text>
            <View style={placeDetailStyles.metaDot} />
            <Text style={placeDetailStyles.metaText}>{place.distance}</Text>
          </View>

          {/* Action tabs: Opiniones, Guardar, Compartir */}
          <View style={placeDetailStyles.tabsRow}>
            <Pressable style={placeDetailStyles.tabItem}>
              <MessageSquare size={20} color={colors.text.tertiary} />
              <Text style={placeDetailStyles.tabItemText}>Opiniones</Text>
            </Pressable>
            <Pressable style={placeDetailStyles.tabItem}>
              <Bookmark size={20} color={colors.text.tertiary} />
              <Text style={placeDetailStyles.tabItemText}>Guardar</Text>
            </Pressable>
            <Pressable style={placeDetailStyles.tabItem}>
              <Share2 size={20} color={colors.text.tertiary} />
              <Text style={placeDetailStyles.tabItemText}>Compartir</Text>
            </Pressable>
          </View>

          {/* Description */}
          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle}>Descripción</Text>
            <Text style={placeDetailStyles.descriptionText}>{place.description}</Text>
          </View>

          {/* Map / Ubicación */}
          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle}>Ubicación</Text>
            <MapPreview
              mapImage={place.mapImage}
              address={place.address}
              city={place.city}
              linkText={place.mapLink}
            />
          </View>

          {/* Information */}
          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle}>Información</Text>
            {place.info.map((item) => (
              <InfoRow
                key={item.id}
                icon={item.icon}
                label={item.label}
                value={item.value}
              />
            ))}
          </View>

          {/* Similar Places */}
          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle}>Lugares Similares</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={placeDetailStyles.similarRow}
            >
              {place.similarPlaces.map((similar) => (
                <SimilarPlaceCard
                  key={similar.id}
                  name={similar.name}
                  image={similar.image}
                  onPress={() => router.push(`/place/${similar.id}`)}
                />
              ))}
            </ScrollView>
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
