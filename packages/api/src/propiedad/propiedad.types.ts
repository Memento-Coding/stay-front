// Contratos del módulo Propiedades (/propiedad).

import type {
  UUID,
  SoftDeletable,
  ConCalificacionAgregada,
} from '../common.types';

/** Entidad Propiedad tal como la devuelve el backend. */
export interface Propiedad extends SoftDeletable, ConCalificacionAgregada {
  id_propiedad: UUID;
  nombre: string;
  descripcion?: string | null;
  direccion: string;
  nit?: string | null;
  foto?: string | null;
  id_propietario: UUID;
}

/** Respuesta de GET /propiedad: lista paginada envuelta. */
export interface PropiedadListResponse {
  total: number;
  propiedades: Propiedad[];
}

/** Respuesta de POST /propiedad: mensaje + entidad creada. */
export interface CreatePropiedadResponse {
  message: string;
  propiedad: Propiedad;
}

/** Respuesta de PUT/DELETE /propiedad/{id}: solo mensaje. */
export interface PropiedadMessageResponse {
  message: string;
}

/** Body para crear una propiedad (POST /propiedad). */
export interface CreatePropiedadRequest {
  nombre: string;
  direccion: string;
  id_propietario: UUID;
  /** Opcionales. */
  descripcion?: string;
  nit?: string;
  foto?: string;
}

/**
 * Body para actualizar una propiedad (PUT /propiedad/{id_propiedad}).
 * Actualización parcial. `id_propietario` no es actualizable.
 */
export interface UpdatePropiedadRequest {
  nombre?: string;
  descripcion?: string;
  direccion?: string;
  nit?: string;
  foto?: string;
}
