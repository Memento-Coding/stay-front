// Contratos de las tablas puente (asociaciones N:M).

import type { UUID } from '../common.types';
import type { Calificacion } from '../calificacion/calificacion.types';

/** Body: POST /evento-calificacion. */
export interface CreateEventoCalificacionRequest {
  id_evento: UUID;
  id_calificacion: UUID;
}

/** Body: POST /propiedad-calificacion. */
export interface CreatePropiedadCalificacionRequest {
  id_propiedad: UUID;
  id_calificacion: UUID;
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
