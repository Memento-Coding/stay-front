// Contratos del módulo Calificaciones (/calificacion).

import type { UUID, ISODateString, SoftDeletable } from '../common.types';

/** Rango válido de estrellas (1–5). */
export type CantidadEstrellas = 1 | 2 | 3 | 4 | 5;

/** Entidad Calificación tal como la devuelve el backend. */
export interface Calificacion extends SoftDeletable {
  id_calificacion: UUID;
  cantidad_estrellas: CantidadEstrellas;
  comentario?: string | null;
  fecha_publicacion?: ISODateString | null;
  id_cliente: UUID;
  /**
   * Nombre corto del autor ("Ana M.") que añaden los GET de reseñas de
   * propiedad y evento. `null` si el usuario ya no existe.
   */
  autor?: string | null;
  /** Foto de perfil del autor, si tiene. */
  foto_autor?: string | null;
}

/** Respuesta de POST /calificacion: mensaje + entidad creada. */
export interface CreateCalificacionResponse {
  message: string;
  calificacion: Calificacion;
}

/** Respuesta de PUT/DELETE /calificacion: solo mensaje. */
export interface CalificacionMessageResponse {
  message: string;
}

/** Body para crear una calificación (POST /calificacion). */
export interface CreateCalificacionRequest {
  /** 1–5. */
  cantidad_estrellas: CantidadEstrellas;
  id_cliente: UUID;
  /** Opcionales. */
  comentario?: string;
  fecha_publicacion?: ISODateString;
}

/**
 * Body para actualizar una calificación
 * (PUT /calificacion/{id_calificacion}). Actualización parcial.
 */
export interface UpdateCalificacionRequest {
  comentario?: string;
  cantidad_estrellas?: CantidadEstrellas;
  fecha_publicacion?: ISODateString;
}
