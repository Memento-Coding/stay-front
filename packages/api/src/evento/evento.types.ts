// Contratos del módulo Eventos (/evento).

import type {
  UUID,
  ISODateString,
  SoftDeletable,
  ConCalificacionAgregada,
} from '../common.types';

/** Entidad Evento tal como la devuelve el backend. */
export interface Evento extends SoftDeletable, ConCalificacionAgregada {
  id_evento: UUID;
  nombre: string;
  fecha_hora_inicio: ISODateString;
  /** Debe ser posterior a `fecha_hora_inicio`. */
  fecha_hora_fin: ISODateString;
}

/**
 * Respuesta de GET /evento cuando viene envuelta.
 * Toleramos también un array directo en el service.
 */
export interface EventoListResponse {
  total: number;
  eventos: Evento[];
}

/** Respuesta de POST /evento: mensaje + entidad creada. */
export interface CreateEventoResponse {
  message: string;
  evento: Evento;
}

/** Respuesta de PUT/DELETE /evento/{id}: solo mensaje. */
export interface EventoMessageResponse {
  message: string;
}

/** Body para crear un evento (POST /evento). */
export interface CreateEventoRequest {
  nombre: string;
  fecha_hora_inicio: ISODateString;
  /** Debe ser posterior a `fecha_hora_inicio`. */
  fecha_hora_fin: ISODateString;
}

/** Body para actualizar un evento (PUT /evento/{id}). Parcial. */
export interface UpdateEventoRequest {
  nombre?: string;
  fecha_hora_inicio?: ISODateString;
  fecha_hora_fin?: ISODateString;
}
