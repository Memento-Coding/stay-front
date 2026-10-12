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
 * Respuesta típica de las operaciones DELETE (borrado lógico).
 * El backend suele responder con un mensaje de confirmación; algunos
 * endpoints pueden devolver el recurso afectado. Se modela laxo para
 * tolerar ambas formas sin romper el tipado del consumidor.
 */
export interface DeleteResponse {
  mensaje?: string;
  eliminado?: boolean;
}
