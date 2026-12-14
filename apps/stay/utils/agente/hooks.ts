import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery, useMutation, useQueryClient } from '@stay/query';
import { useAuthStore } from '@stay/store';
import {
  generarItinerario,
  type ItinerarioInput,
  type ItinerarioResult,
} from './api';
import { agregarPlan, idsMostrados, leerHistorial, type PlanGuardado } from './historial';

/**
 * Los últimos planes se guardan en el teléfono (AsyncStorage) y se leen a través
 * de la caché de React Query. No hay endpoint donde guardarlos.
 *
 * Se guardan por usuario: si otra persona inicia sesión en el mismo teléfono
 * no ve los planes anteriores.
 */
const claveHistorial = (idUsuario: string) => `stay.itinerario.historial.${idUsuario}`;
// Versiones anteriores guardaban solo el último plan, sin fecha.
const claveUltimo = (idUsuario: string) => `stay.itinerario.ultimo.${idUsuario}`;
const claveQuery = (idUsuario: string | undefined) =>
  ['itinerario', 'historial', idUsuario ?? 'anonimo'] as const;

async function leer(idUsuario: string | undefined): Promise<PlanGuardado[]> {
  if (!idUsuario) return [];
  try {
    return leerHistorial(
      await AsyncStorage.getItem(claveHistorial(idUsuario)),
      await AsyncStorage.getItem(claveUltimo(idUsuario)),
    );
  } catch {
    return [];
  }
}

async function guardar(idUsuario: string, historial: PlanGuardado[]): Promise<void> {
  try {
    await AsyncStorage.setItem(claveHistorial(idUsuario), JSON.stringify(historial));
    await AsyncStorage.removeItem(claveUltimo(idUsuario));
  } catch {
    // Si no se puede guardar, el plan sigue disponible en memoria esta sesión.
  }
}

const consultaHistorial = (idUsuario: string | undefined) => ({
  queryKey: claveQuery(idUsuario),
  queryFn: () => leer(idUsuario),
  staleTime: Infinity,
  // Sin esto, la caché se descarta y un plan que no se pudo guardar se perdería.
  gcTime: Infinity,
});

/**
 * Genera un itinerario con lugares que el usuario no ha visto y lo agrega al
 * historial.
 */
export function useGenerarItinerario() {
  const qc = useQueryClient();
  const idUsuario = useAuthStore((s) => s.usuario?.id_usuario);
  return useMutation<ItinerarioResult, Error, Omit<ItinerarioInput, 'excluir'>>({
    mutationKey: ['itinerario', 'generar'],
    mutationFn: async (input) => {
      const historial = await qc.fetchQuery(consultaHistorial(idUsuario));
      return generarItinerario({ ...input, excluir: idsMostrados(historial) });
    },
    onSuccess: async (data, input) => {
      const previo = await qc.fetchQuery(consultaHistorial(idUsuario));
      const historial = agregarPlan(previo, data, input.categorias ?? []);
      qc.setQueryData(claveQuery(idUsuario), historial);
      if (idUsuario) void guardar(idUsuario, historial);
    },
  });
}

/** Últimos planes del usuario actual, del más reciente al más antiguo. */
export function useHistorialItinerarios() {
  const idUsuario = useAuthStore((s) => s.usuario?.id_usuario);
  return useQuery<PlanGuardado[]>({ ...consultaHistorial(idUsuario), enabled: !!idUsuario });
}
