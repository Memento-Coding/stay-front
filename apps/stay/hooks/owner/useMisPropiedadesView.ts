import { useMemo } from 'react';
import { usePropiedades, parsePromedio } from '@stay/api';
import type { Propiedad } from '@stay/api';
import { useAuthStore } from '@stay/store';
import { t } from '@stay/i18n';

// Imagen de respaldo cuando la propiedad no tiene `foto`.
const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80';

/**
 * Forma que consumen las tarjetas del flujo Propietario.
 * Solo campos con origen real en el backend: todo lo demás que muestran esas
 * pantallas (estado, capacidad, aforo, asistentes...) es texto decorativo que
 * vive en el JSX, porque la API no lo expone.
 */
export interface OwnerPropiedadVM {
  id: string;
  nombre: string;
  nit: string;
  direccion: string;
  descripcion: string;
  /** Promedio de estrellas ya parseado a número. */
  rating: number;
  /** Nº de calificaciones recibidas. */
  reviews: number;
  imagen: string;
}

/** Convierte una Propiedad del API en el view-model del propietario. */
export function toOwnerPropiedad(p: Propiedad): OwnerPropiedadVM {
  return {
    id: p.id_propiedad,
    nombre: p.nombre,
    nit: p.nit ?? t('owner.sinNit'),
    direccion: p.direccion,
    descripcion: p.descripcion ?? t('owner.sinDescripcion'),
    rating: parsePromedio(p.calificacion_promedio),
    reviews: p.total_calificaciones ?? 0,
    imagen: p.foto ?? FALLBACK_IMAGE,
  };
}

/**
 * Propiedades del propietario autenticado.
 *
 * El filtro es en cliente a propósito: `GET /propiedad/propietario/{id}`
 * responde 400 (handler roto) y `GET /propiedad?id_propietario=` ignora el
 * parámetro. La lista completa ya está en caché porque la comparten `home`,
 * `explore` y el detalle de propiedad.
 *
 * Nota: en el backend de dev un único propietario semilla posee miles de
 * propiedades, así que las vistas deben paginar lo que renderizan.
 */
/**
 * Detalle de una propiedad para el flujo Propietario.
 * Filtra sobre la lista cacheada porque `GET /propiedad/{id}` no existe (403).
 */
export function useOwnerPropiedadView(id: string | undefined) {
  const query = usePropiedades();

  const raw = useMemo(
    () => (query.data ?? []).find((p) => p.id_propiedad === id),
    [query.data, id],
  );
  const propiedad = useMemo(() => (raw ? toOwnerPropiedad(raw) : undefined), [raw]);

  return {
    propiedad,
    /** DTO sin transformar: el formulario de edición necesita los nulls reales. */
    raw,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
}

export function useMisPropiedadesView() {
  const idUsuario = useAuthStore((st) => st.usuario?.id_usuario);
  const query = usePropiedades();

  const raw = useMemo(
    () =>
      idUsuario
        ? (query.data ?? []).filter((p) => p.id_propietario === idUsuario)
        : [],
    [query.data, idUsuario],
  );

  const items = useMemo(() => raw.map(toOwnerPropiedad), [raw]);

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
