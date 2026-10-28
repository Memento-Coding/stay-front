// Tipos compartidos por todos los módulos de negocio del backend
// stay-serverless-app (AWS Lambda + API Gateway + Sequelize/PostgreSQL).

/**
 * Identificador único. El backend genera UUID v7 desde PostgreSQL.
 * Se modela como `string` para el cliente.
 */
export type UUID = string;

/**
 * Cadena de fecha/hora ISO 8601 (p. ej. "2026-10-01T18:00:00").
 * El backend la maneja como timestamp.
 */
export type ISODateString = string;

/**
 * Marca de borrado lógico presente en las entidades del backend.
 * Las listas GET devuelven únicamente registros con `eliminado = false`.
 */
export interface SoftDeletable {
  eliminado?: boolean;
}

/**
 * Agregados de calificación que el backend embute en `Propiedad` y `Evento`.
 * No aparecen en el contrato documentado, pero vienen en todas las respuestas
 * de lista y de detalle de ambas entidades.
 *
 * Ojo: `calificacion_promedio` llega como **string** (p. ej. `"0.00"`), no
 * como número. Usar `parsePromedio` para consumirlo.
 */
export interface ConCalificacionAgregada {
  calificacion_promedio?: string | null;
  total_calificaciones?: number | null;
}

/**
 * Convierte el promedio string del backend a número. Devuelve 0 cuando el
 * valor falta o no es parseable, para que la UI no tenga que comprobar NaN.
 */
export function parsePromedio(valor?: string | null): number {
  const n = Number(valor);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Respuesta típica de las operaciones DELETE (borrado lógico).
 * El backend suele responder con un mensaje de confirmación; algunos
 * endpoints pueden devolver el recurso afectado. Se modela laxo para
 * tolerar ambas formas sin romper el tipado del consumidor.
 */
export interface DeleteResponse {
  mensaje?: string;
  eliminado?: boolean;
}
