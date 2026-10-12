import { ImageSourcePropType } from 'react-native';

// ===== TYPES =====

export interface PlaceInfo {
  id: string;
  name: string;
  category: string;
  priceRange: string;
  rating: number;
  reviewCount: number;
  distance: string;
  heroImage: ImageSourcePropType;
  description: string;
  address: string;
  city: string;
  mapImage: ImageSourcePropType;
  mapLink: string;
  info: PlaceInfoItem[];
  similarPlaces: SimilarPlace[];
}

export interface PlaceInfoItem {
  id: string;
  icon: string; // nombre del icono de lucide-react-native
  label: string;
  value: string;
}

export interface SimilarPlace {
  id: string;
  name: string;
  image: ImageSourcePropType;
}

// ===== PLACEHOLDER IMAGES =====

const HERO_IMAGE: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop' };
const MAP_IMAGE: ImageSourcePropType = { uri: 'https://maps.googleapis.com/maps/api/staticmap?center=41.3851,2.1734&zoom=15&size=600x300&maptype=roadmap&style=feature:all|element:geometry|color:0x242f3e&style=feature:all|element:labels.text.fill|color:0x746855' };
const SIMILAR_1: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop' };
const SIMILAR_2: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=300&h=200&fit=crop' };
const SIMILAR_3: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=300&h=200&fit=crop' };

// ===== MOCK DATA =====

export const PLACE_DETAIL: PlaceInfo = {
  id: 'place-1',
  name: 'La Boquería Central',
  category: 'RESTAURANTE',
  priceRange: '$$$',
  rating: 4.8,
  reviewCount: 128,
  distance: 'A 1.2km de ti',
  heroImage: HERO_IMAGE,
  description:
    'Descubre los sabores auténticos del mediterráneo en el corazón de la ciudad. La Boquería Central ofrece una experiencia gastronómica única con ingredientes frescos del mercado y una carta de vinos seleccionada para los paladares más exigentes.',
  address: 'Carrer de la Boquería, 8, 08002',
  city: 'Barcelona, España',
  mapImage: MAP_IMAGE,
  mapLink: 'VER EN MAPA',
  info: [
    {
      id: 'info-1',
      icon: 'Clock',
      label: 'Horario',
      value: 'Abierto hoy 15:00 - 23:30',
    },
    {
      id: 'info-2',
      icon: 'Phone',
      label: 'Contacto',
      value: '+34 912 234 567',
    },
    {
      id: 'info-3',
      icon: 'PartyPopper',
      label: 'Evento Especial',
      value: 'Noche de Tapas y DJ',
    },
  ],
  similarPlaces: [
    {
      id: 'similar-1',
      name: 'Bistro del Mar',
      image: SIMILAR_1,
    },
    {
      id: 'similar-2',
      name: 'Taberna Lúciga',
      image: SIMILAR_2,
    },
    {
      id: 'similar-3',
      name: 'El Rincón Verde',
      image: SIMILAR_3,
    },
  ],
};

/**
 * Función helper para obtener un lugar por ID.
 * En producción esto sería un hook con data fetching.
 */
export function getPlaceById(id: string): PlaceInfo | undefined {
  // Por ahora solo tenemos un lugar mock
  if (id === PLACE_DETAIL.id || id === 'place-1') {
    return PLACE_DETAIL;
  }
  return PLACE_DETAIL; // fallback al default para demo
}
