/**
 * Datos quemados para las vistas de Propietario.
 * Reemplazar por llamadas a @stay/api cuando el backend esté listo.
 */

export interface OwnerPropiedad {
  id: string;
  nombre: string;
  nit: string;
  direccion: string;
  descripcion: string;
  rating: number;
  reviews: number;
  eventosProgramados: number;
  estado: 'Activa' | 'En revisión';
  destacada?: boolean;
  altaDemanda?: boolean;
  imagen: string;
  capacidad: string;
}

export interface OwnerEvento {
  id: string;
  nombre: string;
  categoria: string;
  fecha: string;
  mes: string;
  dia: string;
  horario: string;
  estado: 'Confirmado' | 'En Espera' | 'En revisión';
  propiedad: string;
  propiedadesVinculadas: string[];
  asistentes?: string;
  rating?: number;
  reviews?: number;
  imagen: string;
}

export interface OwnerReview {
  id: string;
  nombre: string;
  iniciales: string;
  hace: string;
  rating: number;
  comentario: string;
}

export const ownerPerfil = {
  nombre: 'Alejandro',
  rendimiento: '+18.4%',
  totalPropiedades: 8,
  nuevasEsteMes: 2,
  totalEventos: 14,
  proximos: 3,
  ratingPromedio: 4.8,
  totalResenas: 142,
};

export const propiedades: OwnerPropiedad[] = [
  {
    id: 'villa-serenade',
    nombre: 'Villa Serenade Luxury',
    nit: '901.452.883-1',
    direccion: 'Calle 93 #14-20, Zona Rosa',
    descripcion:
      'Exclusiva villa con piscina climatizada y zonas lounge para celebraciones de alto perfil.',
    rating: 4.9,
    reviews: 48,
    eventosProgramados: 4,
    estado: 'Activa',
    destacada: true,
    imagen:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    capacidad: '120 pax',
  },
  {
    id: 'terraza-sky',
    nombre: 'Terraza Sky Lounge',
    nit: '830.122.904-5',
    direccion: 'Cra 7 #72-41, Chapinero',
    descripcion:
      'Rooftop con vista panorámica 360°, barra de cócteles de autor y escenario para DJ en vivo.',
    rating: 4.7,
    reviews: 35,
    eventosProgramados: 6,
    estado: 'Activa',
    altaDemanda: true,
    imagen:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    capacidad: '120 pax',
  },
  {
    id: 'cafe-macondo',
    nombre: 'Café Cultural Macondo',
    nit: '900.781.332-9',
    direccion: 'Cra 4 #26B-50, La Candelaria',
    descripcion:
      'Espacio acogedor rodeado de literatura, café de especialidad y acústica ideal para veladas acústicas.',
    rating: 4.8,
    reviews: 59,
    eventosProgramados: 2,
    estado: 'Activa',
    imagen:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80',
    capacidad: '60 pax',
  },
];

export const eventos: OwnerEvento[] = [
  {
    id: 'festival-sunset',
    nombre: 'Festival Sunset & Tapas',
    categoria: 'FESTIVAL',
    fecha: 'Sábado, 26 Oct 2024',
    mes: 'OCT',
    dia: '26',
    horario: '16:00 - 23:00 hrs',
    estado: 'Confirmado',
    propiedad: 'Terraza Sky Lounge',
    propiedadesVinculadas: ['Terraza Sky Lounge', 'Salón Principal'],
    asistentes: '28 / 30',
    rating: 4.9,
    reviews: 32,
    imagen:
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80',
  },
  {
    id: 'cata-cafes',
    nombre: 'Cata de Cafés Especiales',
    categoria: 'CATA',
    fecha: 'Jueves, 31 Oct 2024',
    mes: 'OCT',
    dia: '31',
    horario: '18:00 - 21:00 hrs',
    estado: 'Confirmado',
    propiedad: 'Café Cultural Macondo',
    propiedadesVinculadas: ['Café Cultural Macondo'],
    rating: 4.8,
    reviews: 19,
    imagen:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80',
  },
  {
    id: 'lanzamiento-moda',
    nombre: 'Lanzamiento de Moda & Arte',
    categoria: 'LANZAMIENTO',
    fecha: 'Viernes, 08 Nov 2024',
    mes: 'NOV',
    dia: '08',
    horario: '19:00 - 01:00 hrs',
    estado: 'En revisión',
    propiedad: 'Villa Serenade Luxury',
    propiedadesVinculadas: ['Villa Serenade Luxury', 'Terraza Sky Lounge', 'Auditorio Jardín'],
    imagen:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
  },
];

export const proximosEventos: OwnerEvento[] = [
  {
    id: 'cata-vinos',
    nombre: 'Cata de Vinos & Jazz',
    categoria: 'CATA EXCLUSIVA',
    fecha: '24 Oct, 20:00 - 23:30',
    mes: 'OCT',
    dia: '24',
    horario: '20:00 - 23:30',
    estado: 'Confirmado',
    propiedad: 'Terraza Sky Lounge',
    propiedadesVinculadas: ['Terraza Sky Lounge'],
    asistentes: '28 / 30',
    imagen:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
  },
  {
    id: 'noche-acustica',
    nombre: 'Noche Acústica Bohemia',
    categoria: 'MÚSICA EN VIVO',
    fecha: '28 Oct, 19:30 - 22:00',
    mes: 'OCT',
    dia: '28',
    horario: '19:30 - 22:00',
    estado: 'En Espera',
    propiedad: 'Café Cultural Macondo',
    propiedadesVinculadas: ['Café Cultural Macondo'],
    imagen:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
  },
];

export const reviews: OwnerReview[] = [
  {
    id: 'r1',
    nombre: 'Camila R.',
    iniciales: 'CR',
    hace: 'Hace 2 días',
    rating: 5.0,
    comentario:
      'Excelente espacio, impecable atención del dueño y facilidades de sonido de primer nivel.',
  },
  {
    id: 'r2',
    nombre: 'Felipe M.',
    iniciales: 'FM',
    hace: 'Hace 1 semana',
    rating: 4.8,
    comentario: 'La terraza y jardines son increíbles para eventos corporativos.',
  },
];

export const amenidades = [
  'Piscina Climatizada',
  'Fibra 500Mbps',
  '4 Parqueaderos',
  'Vigilancia 24/7',
];

export function getPropiedad(id?: string): OwnerPropiedad {
  return propiedades.find((p) => p.id === id) ?? propiedades[0]!;
}

export function getEvento(id?: string): OwnerEvento {
  return (
    [...eventos, ...proximosEventos].find((e) => e.id === id) ?? eventos[0]!
  );
}
