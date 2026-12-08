import { usePropiedades, parsePromedio } from '@stay/api';
import type { Propiedad } from '@stay/api';

/**
 * Hook de vista para la pantalla de detalle de propiedad.
 *
 * - Obtiene el listado de propiedades y filtra localmente por `id`, porque
 *   el backend no expone `GET /propiedad/{id}` (responde 403). La lista se
 *   cachea 10 minutos en `usePropiedades`, así que normalmente no hay fetch.
 * - El rating sale de los agregados que vienen embebidos en la propiedad
 *   (`calificacion_promedio` / `total_calificaciones`).
 * - Las reseñas se listan aparte con `useResenasPropiedad` y calificar va en
 *   `useCalificar` (crea y asocia la reseña).
 *
 * Tolera arrays vacíos y errores HTTP: `propiedad` será `undefined` en esos
 * casos.
 */
export function usePlaceDetailView(id: string | undefined) {
  const propiedadesQuery = usePropiedades();

  const propiedad: Propiedad | undefined = (propiedadesQuery.data ?? []).find(
    (p) => p.id_propiedad === id,
  );

  return {
    propiedad,
    averageRating: parsePromedio(propiedad?.calificacion_promedio),
    reviewCount: propiedad?.total_calificaciones ?? 0,
    isLoading: propiedadesQuery.isLoading,
    isError: propiedadesQuery.isError,
    refetch: propiedadesQuery.refetch,
  };
}
