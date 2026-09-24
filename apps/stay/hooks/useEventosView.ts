import type { ImageSourcePropType } from 'react-native';
import { useEventos } from '@stay/api';
import type { Evento } from '@stay/api';

const FALLBACK_EVENT_IMAGE: ImageSourcePropType = {
  uri: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop',
};

/** Formatea una fecha ISO a una etiqueta corta tipo "01 OCT • 18:00". */
function formatBadge(fechaInicio: string): string {
  const date = new Date(fechaInicio);
  if (Number.isNaN(date.getTime())) return '';
  const dia = date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
  });
  const hora = date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${dia.toUpperCase()} • ${hora}`;
}

/** View-model para EventCard. */
export interface EventoCardVM {
  id: string;
  title: string;
  location: string;
  image: ImageSourcePropType;
  badge?: string;
  fecha_hora_inicio: string;
  fecha_hora_fin: string;
}

/** Convierte un Evento del API en el view-model de EventCard. */
export function toEventoCard(e: Evento): EventoCardVM {
  return {
    id: e.id_evento,
    title: e.nombre,
    // El backend de eventos no expone ubicación; usamos el rango como apoyo.
    location: '',
    image: FALLBACK_EVENT_IMAGE,
    badge: formatBadge(e.fecha_hora_inicio),
    fecha_hora_inicio: e.fecha_hora_inicio,
    fecha_hora_fin: e.fecha_hora_fin,
  };
}

/**
 * Hook de vista para eventos. Envuelve useEventos() y expone los datos ya
 * mapeados a EventCard. Tolera arrays vacíos y errores HTTP.
 */
export function useEventosView() {
  const query = useEventos();
  const items: EventoCardVM[] = (query.data ?? []).map(toEventoCard);

  return {
    items,
    raw: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error ?? null,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
}
