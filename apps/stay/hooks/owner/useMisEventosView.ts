import { useMemo } from 'react';
import { useEventosPorPropietario, parsePromedio } from '@stay/api';
import type { Evento } from '@stay/api';
import { useAuthStore } from '@stay/store';
import { formatoFecha, t } from '@stay/i18n';

/**
 * El backend devuelve las fechas con sufijo `Z` (p. ej.
 * `"2026-10-01T18:00:00.000Z"`) aunque se guardan como hora local del evento.
 * Se formatea en UTC a propósito: con la zona del dispositivo (UTC-5 en
 * Colombia) se mostrarían 5 horas antes de lo que el propietario escribió.
 */
const ZONA = 'UTC';

function fechaValida(iso: string): Date | null {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** "sáb, 01 oct 2026" */
function formatearFecha(iso: string): string {
  const d = fechaValida(iso);
  if (!d) return t('owner.fechaNoDisponible');
  return formatoFecha({
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: ZONA,
  }).format(d);
}

/** "18:00" */
function formatearHora(iso: string): string {
  const d = fechaValida(iso);
  if (!d) return '--:--';
  return formatoFecha({
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: ZONA,
  }).format(d);
}

/** "OCT" */
function formatearMes(iso: string): string {
  const d = fechaValida(iso);
  if (!d) return '---';
  return formatoFecha({ month: 'short', timeZone: ZONA })
    .format(d)
    .replace('.', '')
    .toUpperCase();
}

/** "01" */
function formatearDia(iso: string): string {
  const d = fechaValida(iso);
  if (!d) return '--';
  return formatoFecha({ day: '2-digit', timeZone: ZONA }).format(d);
}

/**
 * Forma que consumen las tarjetas de evento del flujo Propietario.
 * Solo campos con origen real: `categoria`, `estado`, `asistentes` y la
 * imagen de cabecera no existen en el backend y quedan como decoración
 * en el JSX.
 */
export interface OwnerEventoVM {
  id: string;
  nombre: string;
  /** "sáb, 01 oct 2026" */
  fecha: string;
  /** "OCT" */
  mes: string;
  /** "01" */
  dia: string;
  /** "18:00 - 23:00 hrs" */
  horario: string;
  rating: number;
  reviews: number;
  /** URL de la foto del evento, o null. */
  foto: string | null;
  /**
   * Propiedades vinculadas. `null` cuando el backend no informa la relación
   * (versión anterior del endpoint): en ese caso no se muestra la sección.
   */
  propiedades: { id: string; nombre: string }[] | null;
}

/** Convierte un Evento del API en el view-model del propietario. */
export function toOwnerEvento(e: Evento): OwnerEventoVM {
  return {
    id: e.id_evento,
    nombre: e.nombre,
    fecha: formatearFecha(e.fecha_hora_inicio),
    mes: formatearMes(e.fecha_hora_inicio),
    dia: formatearDia(e.fecha_hora_inicio),
    horario: `${formatearHora(e.fecha_hora_inicio)} - ${formatearHora(
      e.fecha_hora_fin,
    )} hrs`,
    rating: parsePromedio(e.calificacion_promedio),
    reviews: e.total_calificaciones ?? 0,
    foto: e.foto ?? null,
    propiedades: Array.isArray(e.propiedades)
      ? e.propiedades.map((p) => ({ id: p.id_propiedad, nombre: p.nombre }))
      : null,
  };
}

/**
 * Eventos del propietario autenticado.
 *
 * Usa `GET /eventos/propietario/{id}` porque la entidad `Evento` no expone
 * `id_propietario` y por tanto no hay forma de filtrarlos en cliente.
 */
export function useMisEventosView() {
  const idUsuario = useAuthStore((st) => st.usuario?.id_usuario);
  const query = useEventosPorPropietario(idUsuario);

  const raw = useMemo(() => query.data ?? [], [query.data]);
  const items = useMemo(() => raw.map(toOwnerEvento), [raw]);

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
