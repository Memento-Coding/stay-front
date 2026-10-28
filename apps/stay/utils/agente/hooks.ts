import { useQuery, useMutation, useQueryClient } from '@stay/query';
import {
  generarItinerario,
  type ItinerarioInput,
  type ItinerarioResult,
} from './api';

/**
 * Clave del último itinerario generado. Se guarda en la caché de React Query
 * para que la pestaña «Planea tu viaje» pueda mostrarlo sin regenerarlo.
 *
 * Limitación conocida: no hay persister configurado en el QueryClient, así
 * que esto vive solo en memoria y se pierde al reiniciar la app. Para que
 * sobreviva habría que añadir un store persistido.
 */
export const ITINERARIO_ULTIMO_KEY = ['itinerario', 'ultimo'] as const;

/** Genera un itinerario y lo deja en caché para compartirlo entre pantallas. */
export function useGenerarItinerario() {
  const qc = useQueryClient();
  return useMutation<ItinerarioResult, Error, ItinerarioInput>({
    mutationKey: ['itinerario', 'generar'],
    mutationFn: (input) => generarItinerario(input),
    onSuccess: (data) => {
      qc.setQueryData(ITINERARIO_ULTIMO_KEY, data);
    },
  });
}

/**
 * Último itinerario generado en esta sesión.
 * Solo lee la caché: `enabled: false` evita cualquier petición.
 */
export function useUltimoItinerario() {
  return useQuery<ItinerarioResult | null>({
    queryKey: ITINERARIO_ULTIMO_KEY,
    queryFn: () => null,
    enabled: false,
    staleTime: Infinity,
  });
}
