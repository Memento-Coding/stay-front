// Contratos de las tablas puente (asociaciones N:M).

import type { UUID, ISODateString } from '../common.types';
import type { Calificacion, CantidadEstrellas } from '../calificacion/calificacion.types';

/**
 * Campos de la reseña que crean `/evento-calificacion` y
 * `/propiedad-calificacion`.
 *
 * Medido en dev (2026-10-28): estas rutas no reciben el par
 * `{ id_x, id_calificacion }` del documento de contratos, sino que crean la
 * calificación y la asociación en una sola llamada. Con el par documentado
 * responden 400 «id_evento, id_cliente y cantidad_estrellas son
 * obligatorios». No hay que llamar antes a `POST /calificacion`.
 */
interface ResenaBody {
  id_cliente: UUID;
  /** 1–5. */
  cantidad_estrellas: CantidadEstrellas;
  comentario?: string;
  fecha_publicacion?: ISODateString;
}

/** Body: POST /evento-calificacion. */
export interface CreateEventoCalificacionRequest extends ResenaBody {
  id_evento: UUID;
}

/** Body: POST /propiedad-calificacion. */
export interface CreatePropiedadCalificacionRequest extends ResenaBody {
  id_propiedad: UUID;
}

/** Body: POST /propiedad-evento. */
export interface CreatePropiedadEventoRequest {
  id_propiedad: UUID;
  id_evento: UUID;
}

/**
 * Registro genérico de asociación que el backend suele devolver al crear
 * una relación puente (par de UUIDs). Se modela laxo para tolerar campos
 * adicionales (p. ej. un id propio de la fila puente).
 */
export interface AsociacionRegistro {
  id_evento?: UUID;
  id_calificacion?: UUID;
  id_propiedad?: UUID;
}

/**
 * Respuesta de GET /evento-calificacion/{id_evento}:
 * calificaciones asociadas a un evento.
 */
export type CalificacionesDeEvento = Calificacion[];

/**
 * GET /propiedad-calificacion/{id_propiedad}: reseñas públicas de una
 * propiedad, las más recientes primero (lista vacía si no tiene).
 */
export type CalificacionesDePropiedad = Calificacion[];
