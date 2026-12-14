import type { ItinerarioResult } from './api';

/** Un plan guardado en el teléfono. */
export interface PlanGuardado {
  id: string;
  /** ISO 8601. `null` en el plan que guardó una versión anterior, sin fecha. */
  fecha: string | null;
  /** Gustos con los que se armó. */
  gustos: string[];
  plan: ItinerarioResult;
}

export const MAX_HISTORIAL = 20;

/** Pone el plan de primero y deja solo los últimos MAX_HISTORIAL. */
export function agregarPlan(
  historial: readonly PlanGuardado[],
  plan: ItinerarioResult,
  gustos: string[],
  ahora = new Date(),
): PlanGuardado[] {
  // Un plan sin paradas no sirve para volver a abrirlo.
  if (plan.itinerario.length === 0) return [...historial];
  const fecha = ahora.toISOString();
  return [{ id: fecha, fecha, gustos, plan }, ...historial].slice(0, MAX_HISTORIAL);
}

/** Lugares ya mostrados, del más antiguo al más reciente y sin repetir. */
export function idsMostrados(historial: readonly PlanGuardado[]): string[] {
  const ids = historial.flatMap((h) => h.plan.itinerario.flatMap((p) => p.id ?? []));
  // `historial` va del más reciente al más antiguo. El Set conserva la primera
  // aparición, o sea la última vez que se mostró cada lugar.
  return [...new Set(ids)].reverse();
}

/** Lee el historial guardado; si no existe, rescata el último plan anterior. */
export function leerHistorial(rawHistorial: string | null, rawUltimo: string | null): PlanGuardado[] {
  try {
    if (rawHistorial) {
      const datos: unknown = JSON.parse(rawHistorial);
      return Array.isArray(datos)
        ? (datos as PlanGuardado[]).filter((h) => Array.isArray(h?.plan?.itinerario))
        : [];
    }
    const ultimo = rawUltimo ? (JSON.parse(rawUltimo) as ItinerarioResult) : null;
    return ultimo?.itinerario?.length
      ? [{ id: 'anterior', fecha: null, gustos: [], plan: ultimo }]
      : [];
  } catch {
    // Un valor corrupto no debe romper la pestaña.
    return [];
  }
}
