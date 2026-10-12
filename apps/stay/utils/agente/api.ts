// Capa de API del agente de itinerarios.
// Consume el endpoint POST /agente/itinerario (Strands + Nova en Bedrock).

const AGENT_URL =
  process.env.EXPO_PUBLIC_AGENT_URL ??
  'https://robf5bw32i.execute-api.us-east-2.amazonaws.com/dev';

/** Una parada del itinerario. */
export interface Parada {
  orden: number;
  hora: string;
  actividad: string;
  nombre: string;
  categoria?: string;
  calificacion?: number;
  relevancia?: number;
  score_final?: number;
  distancia_km?: number;
  distancia_desde_anterior_km?: number;
  lat?: number;
  lon?: number;
}

/** Respuesta del endpoint del agente. */
export interface ItinerarioResult {
  ciudad: string;
  itinerario: Parada[];
  texto: string;
  metricas: {
    candidatos: number;
    seleccionados: number;
    orquestador: string;
  };
}

/** Datos que se le pasan al agente para armar el itinerario. */
export interface ItinerarioInput {
  lat: number;
  lon: number;
  ciudad?: string;
  preferencias: string[];
  cantidad_lugares?: number;
  tiempo_disponible_horas?: number;
}

export class AgentError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'AgentError';
    this.status = status;
  }
}

/** Solicita un itinerario al agente. */
export async function generarItinerario(
  input: ItinerarioInput
): Promise<ItinerarioResult> {
  const body = {
    ubicacion: {
      lat: input.lat,
      lon: input.lon,
      ...(input.ciudad ? { ciudad: input.ciudad } : {}),
    },
    preferencias: input.preferencias,
    cantidad_lugares: input.cantidad_lugares ?? 3,
    ...(input.tiempo_disponible_horas
      ? { tiempo_disponible_horas: input.tiempo_disponible_horas }
      : {}),
  };

  let res: Response;
  try {
    res = await fetch(`${AGENT_URL}/agente/itinerario`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new AgentError(
      'No se pudo conectar con el agente. Revisa tu conexión.',
      0
    );
  }

  let data: any = null;
  try {
    data = await res.json();
  } catch {
    // sin cuerpo JSON
  }

  if (!res.ok) {
    const msg = data?.error || data?.message || 'El agente no pudo responder';
    throw new AgentError(msg, res.status);
  }

  return data as ItinerarioResult;
}
