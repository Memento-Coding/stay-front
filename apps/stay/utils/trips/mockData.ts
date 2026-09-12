import { ImageSourcePropType } from 'react-native';

// ===== TYPES =====

export interface TripItem {
  id: string;
  title: string;
  dateRange: string;
  savedPlaces: number;
  image: ImageSourcePropType;
  companions: string[]; // URIs de avatares
}

export interface TripSection {
  month: string;
  trips: TripItem[];
}

export type TripTab = 'upcoming' | 'past' | 'saved';

export interface TripTabOption {
  key: TripTab;
  label: string;
}

// ===== CONSTANTS =====

export const TRIP_TABS: TripTabOption[] = [
  { key: 'upcoming', label: 'PRÓXIMOS' },
  { key: 'past', label: 'PASADOS' },
  { key: 'saved', label: 'GUARDADOS' },
];

// ===== PLACEHOLDER IMAGES =====

const TRIP_IMAGE_1: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=600&h=400&fit=crop' };
const TRIP_IMAGE_2: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1583225173760-4f1ffee9d838?w=600&h=400&fit=crop' };
const TRIP_IMAGE_3: ImageSourcePropType = { uri: 'https://images.unsplash.com/photo-1568736333610-eae6e0ab0f68?w=600&h=400&fit=crop' };

// ===== MOCK DATA =====

export const TRIPS_UPCOMING: TripSection[] = [
  {
    month: 'OCTUBRE 2024',
    trips: [
      {
        id: 'trip-1',
        title: 'Fin de semana en Medellín',
        dateRange: 'Oct 12 - Oct 15, 2024',
        savedPlaces: 12,
        image: TRIP_IMAGE_1,
        companions: [
          'https://i.pravatar.cc/100?img=1',
          'https://i.pravatar.cc/100?img=2',
          'https://i.pravatar.cc/100?img=3',
        ],
      },
    ],
  },
  {
    month: 'NOVIEMBRE 2024',
    trips: [
      {
        id: 'trip-2',
        title: 'Escapada a Guatapé',
        dateRange: 'Nov 02 - Nov 04, 2024',
        savedPlaces: 5,
        image: TRIP_IMAGE_2,
        companions: [
          'https://i.pravatar.cc/100?img=4',
          'https://i.pravatar.cc/100?img=5',
        ],
      },
    ],
  },
  {
    month: 'DICIEMBRE 2024',
    trips: [
      {
        id: 'trip-3',
        title: 'Navidad en Bogotá',
        dateRange: 'Dic 20 - Dic 26, 2024',
        savedPlaces: 8,
        image: TRIP_IMAGE_3,
        companions: [
          'https://i.pravatar.cc/100?img=6',
          'https://i.pravatar.cc/100?img=7',
          'https://i.pravatar.cc/100?img=8',
          'https://i.pravatar.cc/100?img=9',
        ],
      },
    ],
  },
];

export const TRIPS_PAST: TripSection[] = [];
export const TRIPS_SAVED: TripSection[] = [];

/**
 * Obtiene las secciones de viajes según el tab activo
 */
export function getTripsByTab(tab: TripTab): TripSection[] {
  switch (tab) {
    case 'upcoming':
      return TRIPS_UPCOMING;
    case 'past':
      return TRIPS_PAST;
    case 'saved':
      return TRIPS_SAVED;
    default:
      return TRIPS_UPCOMING;
  }
}
