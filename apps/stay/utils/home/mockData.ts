import { ImageSourcePropType } from 'react-native';

// ===== TYPES =====

export interface Category {
  id: string;
  label: string;
  icon: string; // nombre del icono de lucide-react-native
}

export interface EventItem {
  id: string;
  title: string;
  location: string;
  image: ImageSourcePropType;
  badge?: string;
}

export interface PromoItem {
  id: string;
  badge: string;
  discount: string;
  description: string;
  image: ImageSourcePropType;
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
}

// ===== PLACEHOLDER IMAGES (replace with actual assets) =====

const PLACEHOLDER_EVENT_1: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop' };
const PLACEHOLDER_EVENT_2: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop' };
const PLACEHOLDER_EVENT_3: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=400&h=300&fit=crop' };
const PLACEHOLDER_PROMO: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=300&fit=crop' };
const PLACEHOLDER_EXP_1: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop' };
const PLACEHOLDER_EXP_2: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&h=300&fit=crop' };

// ===== MOCK DATA =====

export const CATEGORIES: Category[] = [
  { id: 'restaurants', label: 'Restaurantes', icon: 'UtensilsCrossed' },
  { id: 'shopping', label: 'Shopping', icon: 'ShoppingBag' },
  { id: 'nightlife', label: 'Nightlife', icon: 'Wine' },
  { id: 'culture', label: 'Cultura', icon: 'Landmark' },
  { id: 'nature', label: 'Naturaleza', icon: 'TreePine' },
];

export const EVENTS: EventItem[] = [
  {
    id: 'event-1',
    title: 'Jazz Night en Vivo',
    location: 'Chapinero Alto',
    image: PLACEHOLDER_EVENT_1,
    badge: 'HOY • 18:00',
  },
  {
    id: 'event-2',
    title: 'Tour Gastronómico',
    location: 'El Centro',
    image: PLACEHOLDER_EVENT_2,
    badge: 'SÁB • 10:00',
  },
  {
    id: 'event-3',
    title: 'Exposición de Arte',
    location: 'La Candelaria',
    image: PLACEHOLDER_EVENT_3,
    badge: 'DOM • 14:00',
  },
];

export const PROMOS: PromoItem[] = [
  {
    id: 'promo-1',
    badge: 'HOT DEAL',
    discount: '20% OFF',
    description: 'En hoteles seleccionados',
    image: PLACEHOLDER_PROMO,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    title: 'Taller de Barismo',
    subtitle: 'Desde $60k',
    image: PLACEHOLDER_EXP_1,
  },
  {
    id: 'exp-2',
    title: 'Noche de Rooftop',
    subtitle: 'Acceso VIP',
    image: PLACEHOLDER_EXP_2,
  },
];
