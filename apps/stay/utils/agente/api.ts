import { t } from '@stay/i18n';
// Capa de API del agente de itinerarios.
// Consume el endpoint POST /agente/itinerario (Strands + Nova en Bedrock).

const AGENT_URL =
  process.env.EXPO_PUBLIC_AGENT_URL ??
  'https://robf5bw32i.execute-api.us-east-2.amazonaws.com/dev';

/** Una parada del itinerario. */
export interface Parada {
  orden: number;
  /** Id del negocio en el agente. Falta en los planes de versiones anteriores. */
  id?: string;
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
    /** Paradas que el usuario ya había visto en otro plan. */
    repetidos?: number;
    /** Gustos de los que ya se mostró todo lo que hay cerca. */
    gustos_agotados?: string[];
    orquestador: string;
  };
}

/** Franja de presupuesto que acepta el agente. */
export type Presupuesto = 'bajo' | 'medio' | 'alto';

/** Pesos del ranking. Deben sumar 1. */
export interface PesosRanking {
  relevancia: number;
  proximidad: number;
  calificacion: number;
  preferencias: number;
}

/** Presets de ranking que se ofrecen en la UI. */
export const PESOS_PRESETS = {
  cerca: {
    relevancia: 0.2,
    proximidad: 0.6,
    calificacion: 0.1,
    preferencias: 0.1,
  },
  equilibrado: {
    relevancia: 0.35,
    proximidad: 0.4,
    calificacion: 0.15,
    preferencias: 0.1,
  },
  relevante: {
    relevancia: 0.6,
    proximidad: 0.15,
    calificacion: 0.15,
    preferencias: 0.1,
  },
} as const satisfies Record<string, PesosRanking>;

export type PesosPreset = keyof typeof PESOS_PRESETS;

/** Datos que se le pasan al agente para armar el itinerario. */
export interface ItinerarioInput {
  lat: number;
  lon: number;
  ciudad?: string;
  /** Texto libre; alimenta la búsqueda vectorial. */
  preferencias: string[];
  /** Filtro estricto por nombre canónico de categoría (`categoria = ANY`). */
  categorias?: string[];
  /** Ids ya mostrados, del más antiguo al más reciente, para traer lugares nuevos. */
  excluir?: string[];
  presupuesto?: Presupuesto;
  pesos?: PesosRanking;
  /**
   * OJO: el backend **ignora** este campo. Se envía igualmente por si lo
   * implementa, pero hoy el agente devuelve siempre 10 paradas.
   */
  cantidad_lugares?: number;
  tiempo_disponible_horas?: number;
}

/** Resumen calculado a partir del JSON del agente (nada de texto crudo). */
export function resumirItinerario(res: ItinerarioResult) {
  const paradas = res.itinerario;
  const total = paradas.length;
  const horaInicio = paradas[0]?.hora ?? '10:00';
  const horaFin = paradas[total - 1]?.hora ?? horaInicio;
  const distanciaTotal = paradas.reduce(
    (acc, p) => acc + (p.distancia_desde_anterior_km ?? 0),
    0,
  );
  // Tipos de actividad únicos, para un chip-resumen.
  const actividades = Array.from(
    new Set(paradas.map((p) => p.actividad).filter(Boolean)),
  );
  return {
    total,
    horaInicio,
    horaFin,
    distanciaTotal: Math.round(distanciaTotal * 10) / 10,
    actividades,
  };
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
    ...(input.categorias?.length ? { categorias: input.categorias } : {}),
    ...(input.excluir?.length ? { excluir: input.excluir } : {}),
    ...(input.presupuesto ? { presupuesto: input.presupuesto } : {}),
    ...(input.pesos ? { pesos: input.pesos } : {}),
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
      t('agente.errConexion'),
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
    const msg = data?.error || data?.message || t('agente.errRespuesta');
    throw new AgentError(msg, res.status);
  }

  return data as ItinerarioResult;
}
