import {
  usePropiedades,
  useCalificaciones,
  useCreateCalificacion,
} from '@stay/api';
import type { Propiedad, Calificacion } from '@stay/api';

/**
 * Hook de vista para la pantalla de detalle de propiedad.
 *
 * - Obtiene el listado de propiedades y filtra localmente por `id`.
 * - Obtiene el listado de calificaciones (reseñas) para renderizarlas.
 * - Expone la mutación para crear una calificación.
 *
 * Tolera arrays vacíos y errores HTTP: `propiedad` será `undefined` y
 * `reviews` un arreglo vacío en esos casos.
 */
export function usePlaceDetailView(id: string | undefined) {
  const propiedadesQuery = usePropiedades();
  const calificacionesQuery = useCalificaciones();
  const createCalificacion = useCreateCalificacion();

  const propiedad: Propiedad | undefined = (propiedadesQuery.data ?? []).find(
    (p) => p.id_propiedad === id,
  );

  const reviews: Calificacion[] = calificacionesQuery.data ?? [];

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.cantidad_estrellas, 0) /
        reviews.length
      : 0;

  return {
    propiedad,
    reviews,
    reviewCount: reviews.length,
    averageRating,
    isLoading: propiedadesQuery.isLoading || calificacionesQuery.isLoading,
    isError: propiedadesQuery.isError || calificacionesQuery.isError,
    createCalificacion,
    refetch: () => {
      void propiedadesQuery.refetch();
      void calificacionesQuery.refetch();
    },
  };
}
