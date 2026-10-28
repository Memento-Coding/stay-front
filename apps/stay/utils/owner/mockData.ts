/**
 * Datos de ejemplo que todavía necesitan las vistas de Propietario.
 *
 * Las propiedades y los eventos ya vienen de la API real a través de
 * `apps/stay/hooks/owner/`. Aquí solo queda lo que el backend no expone:
 *
 * - `reviews`: no existe ningún endpoint para listar calificaciones.
 *   `GET /calificacion` responde 400 y no hay `GET /propiedad-calificacion/{id}`.
 *   El promedio y el total sí son reales (vienen embebidos en cada propiedad
 *   como `calificacion_promedio` / `total_calificaciones`).
 */

export interface OwnerReview {
  id: string;
  nombre: string;
  iniciales: string;
  hace: string;
  rating: number;
  comentario: string;
}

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
