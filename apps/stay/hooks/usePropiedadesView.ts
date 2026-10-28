import { useMemo } from 'react';
import { usePropiedades, parsePromedio } from '@stay/api';
import type { Propiedad } from '@stay/api';

/**
 * Forma que consumen las tarjetas de la UI (Event/Experience cards y
 * resultados de búsqueda). La imagen de respaldo la pone `ImagenConRespaldo`.
 */
export interface PropiedadCardVM {
  id: string;
  title: string;
  address: string;
  description: string;
  foto: string | null;
  rating: number;
  reviews: number;
}

/** Convierte una Propiedad del API en el view-model de tarjeta. */
export function toPropiedadCard(p: Propiedad): PropiedadCardVM {
  return {
    id: p.id_propiedad,
    title: p.nombre,
    address: p.direccion,
    description: p.descripcion ?? '',
    foto: p.foto?.trim() ? p.foto.trim() : null,
    rating: parsePromedio(p.calificacion_promedio),
    reviews: p.total_calificaciones ?? 0,
  };
}

/** Normaliza un nombre para comparar: mayúsculas y espacios colapsados. */
export function normalizarNombre(nombre: string): string {
  return nombre.trim().toUpperCase().replace(/\s+/g, ' ');
}

/**
 * Hook de vista para las propiedades. Envuelve usePropiedades() de @stay/api
 * y expone los datos ya mapeados a las props de las tarjetas, además de los
 * estados de carga/error/refresco. Tolera arrays vacíos y errores HTTP.
 *
 * El mapeo va en `useMemo` porque el backend devuelve el catálogo completo
 * (~5000 propiedades) y recorrerlo en cada render sale caro.
 */
export function usePropiedadesView() {
  const query = usePropiedades();
  const raw = useMemo(
    () => (Array.isArray(query.data) ? query.data : []),
    [query.data],
  );
  const items: PropiedadCardVM[] = useMemo(
    () => raw.map(toPropiedadCard),
    [raw],
  );

  return {
    items,
    /** Datos crudos del API por si la vista necesita más campos. */
    raw,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error ?? null,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
}
