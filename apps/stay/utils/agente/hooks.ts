import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery, useMutation, useQueryClient } from '@stay/query';
import { useAuthStore } from '@stay/store';
import {
  generarItinerario,
  type ItinerarioInput,
  type ItinerarioResult,
} from './api';

/**
 * Clave base del último itinerario generado. La pestaña «Planea tu viaje» lo
 * lee de la caché de React Query, y se guarda también en AsyncStorage para
 * que sobreviva al cerrar la app.
 *
 * Se guarda por usuario: si otra persona inicia sesión en el mismo teléfono
 * no ve el plan anterior.
 */
export const ITINERARIO_ULTIMO_KEY = ['itinerario', 'ultimo'] as const;

const claveAlmacen = (idUsuario: string) => `stay.itinerario.ultimo.${idUsuario}`;
const claveQuery = (idUsuario: string | undefined) =>
  [...ITINERARIO_ULTIMO_KEY, idUsuario ?? 'anonimo'] as const;

async function leerGuardado(idUsuario: string): Promise<ItinerarioResult | null> {
  try {
    const raw = await AsyncStorage.getItem(claveAlmacen(idUsuario));
    return raw ? (JSON.parse(raw) as ItinerarioResult) : null;
  } catch {
    // Un valor corrupto o un fallo de almacenamiento no debe romper la pestaña.
    return null;
  }
}

async function guardar(idUsuario: string, data: ItinerarioResult): Promise<void> {
  try {
    await AsyncStorage.setItem(claveAlmacen(idUsuario), JSON.stringify(data));
  } catch {
    // Si no se puede guardar, el plan sigue disponible en memoria esta sesión.
  }
}

/** Genera un itinerario, lo deja en caché y lo guarda en el dispositivo. */
export function useGenerarItinerario() {
  const qc = useQueryClient();
  const idUsuario = useAuthStore((s) => s.usuario?.id_usuario);
  return useMutation<ItinerarioResult, Error, ItinerarioInput>({
    mutationKey: ['itinerario', 'generar'],
    mutationFn: (input) => generarItinerario(input),
    onSuccess: (data) => {
      qc.setQueryData(claveQuery(idUsuario), data);
      if (idUsuario) void guardar(idUsuario, data);
    },
  });
}

/**
 * Último itinerario generado por el usuario actual. Lo lee del dispositivo
 * una sola vez; después se mantiene en caché (`staleTime: Infinity`).
 */
export function useUltimoItinerario() {
  const idUsuario = useAuthStore((s) => s.usuario?.id_usuario);
  return useQuery<ItinerarioResult | null>({
    queryKey: claveQuery(idUsuario),
    queryFn: () => (idUsuario ? leerGuardado(idUsuario) : Promise.resolve(null)),
    enabled: !!idUsuario,
    staleTime: Infinity,
  });
}
