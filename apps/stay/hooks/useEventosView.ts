import { useMemo } from 'react';
import { useEventos, parsePromedio } from '@stay/api';
import type { Evento } from '@stay/api';
import { formatoFecha } from '@stay/i18n';

// El backend guarda la hora local pero la devuelve con sufijo `Z`: se formatea
// en UTC para mostrar la hora tal cual se guardó. En la zona del dispositivo
// saldría desplazada 5 h (ver useMisEventosView.ts).
const DIA = () => formatoFecha({ day: '2-digit', month: 'short', timeZone: 'UTC' });
const HORA = () => formatoFecha({ hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' });
const FECHA_LARGA = () =>
  formatoFecha({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function fecha(iso: string): Date | null {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Etiqueta corta tipo "01 OCT • 18:00". */
export function formatBadge(iso: string): string {
  const d = fecha(iso);
  if (!d) return '';
  return `${DIA().format(d).replace('.', '').toUpperCase()} • ${HORA().format(d)}`;
}

/** "miércoles, 1 de octubre de 2026" */
export function formatFechaLarga(iso: string): string {
  const d = fecha(iso);
  return d ? FECHA_LARGA().format(d) : '';
}

/** "18:00 – 23:00" */
export function formatHorario(inicio: string, fin: string): string {
  const a = fecha(inicio);
  const b = fecha(fin);
  if (!a || !b) return '';
  return `${HORA().format(a)} – ${HORA().format(b)}`;
}

/** View-model para EventCard. */
export interface EventoCardVM {
  id: string;
  title: string;
  /** Fecha y horario legibles: el backend no expone ubicación del evento. */
  subtitle: string;
  badge: string;
  rating: number;
  reviews: number;
  foto: string | null;
  fecha_hora_inicio: string;
  fecha_hora_fin: string;
}

/** Convierte un Evento del API en el view-model de EventCard. */
export function toEventoCard(e: Evento): EventoCardVM {
  return {
    id: e.id_evento,
    title: e.nombre,
    subtitle: `${formatFechaLarga(e.fecha_hora_inicio)} · ${formatHorario(e.fecha_hora_inicio, e.fecha_hora_fin)}`,
    badge: formatBadge(e.fecha_hora_inicio),
    rating: parsePromedio(e.calificacion_promedio),
    reviews: e.total_calificaciones ?? 0,
    foto: e.foto ?? null,
    fecha_hora_inicio: e.fecha_hora_inicio,
    fecha_hora_fin: e.fecha_hora_fin,
  };
}

/**
 * Hook de vista para eventos. Envuelve useEventos() y expone los datos ya
 * mapeados a EventCard, ordenados por fecha de inicio. Tolera arrays vacíos
 * y errores HTTP.
 */
export function useEventosView() {
  const query = useEventos();
  const raw = useMemo(() => query.data ?? [], [query.data]);
  const items: EventoCardVM[] = useMemo(
    () =>
      raw
        .map(toEventoCard)
        .sort((a, b) => a.fecha_hora_inicio.localeCompare(b.fecha_hora_inicio)),
    [raw],
  );

  return {
    items,
    raw,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error ?? null,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
}
