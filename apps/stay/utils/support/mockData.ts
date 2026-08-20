import { ImageSourcePropType } from 'react-native';

// ===== TYPES =====

export type TicketSeverity = 'high' | 'medium' | 'low';
export type SupportSegment = 'users' | 'owners';

export interface TicketItem {
  id: string;
  name: string;
  avatar: ImageSourcePropType;
  severity: TicketSeverity;
  title: string;
  excerpt: string;
  time: string;
}

export interface SegmentOption {
  key: SupportSegment;
  label: string;
}

// ===== CONSTANTS =====

export const SUPPORT_SEGMENTS: SegmentOption[] = [
  { key: 'users', label: 'Usuarios' },
  { key: 'owners', label: 'Propietarios' },
];

// ===== MOCK DATA =====

export const TICKETS_USERS: TicketItem[] = [
  {
    id: 'ticket-1',
    name: 'Sarah Jiménez',
    avatar: { uri: 'https://i.pravatar.cc/100?img=32' },
    severity: 'high',
    title: 'Error al procesar pago',
    excerpt: 'La transacción de reserva del hotel fue rechazada pero se realizó el cobro...',
    time: 'Hace 2 min',
  },
  {
    id: 'ticket-2',
    name: 'Michael Chen',
    avatar: { uri: 'https://i.pravatar.cc/100?img=11' },
    severity: 'medium',
    title: 'Actualización de anuncio pendiente',
    excerpt: 'Añadí fotos nuevas pero no se reflejan en la publicación de mi establecimiento...',
    time: 'Hace 15 min',
  },
  {
    id: 'ticket-3',
    name: 'Emma Watson',
    avatar: { uri: 'https://i.pravatar.cc/100?img=5' },
    severity: 'low',
    title: 'Solicitud de cierre de cuenta',
    excerpt: 'Por motivos personales quisiera dar de baja mi cuenta premium...',
    time: 'Hace 1h',
  },
  {
    id: 'ticket-4',
    name: 'David López',
    avatar: { uri: 'https://i.pravatar.cc/100?img=15' },
    severity: 'medium',
    title: 'Instrucciones de check-in',
    excerpt: 'No recibí el correo con las instrucciones para el check-in del hotel reservado...',
    time: 'Hace 3h',
  },
];

export const TICKETS_OWNERS: TicketItem[] = [];

/**
 * Obtiene tickets según el segmento activo
 */
export function getTicketsBySegment(segment: SupportSegment): TicketItem[] {
  switch (segment) {
    case 'users':
      return TICKETS_USERS;
    case 'owners':
      return TICKETS_OWNERS;
    default:
      return TICKETS_USERS;
  }
}
