import { useQuery, useMutation, useQueryClient } from '@stay/query';
import {
  getCategorias,
  getPreferencias,
  savePreferencias,
  type Categoria,
  type PreferenciasPayload,
} from './api';

export type { PreferenciasPayload };

/** Catálogo completo de categorías (se cachea 5 min). */
export function useCategorias() {
  return useQuery<Categoria[]>({
    queryKey: ['categorias'],
    queryFn: ({ signal }) => getCategorias(signal),
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Preferencias guardadas del usuario (array de slugs).
 * `enabled` evita la consulta si aún no hay userId.
 */
export function usePreferencias(userId: string | undefined) {
  return useQuery<string[]>({
    queryKey: ['preferencias', userId],
    queryFn: ({ signal }) => getPreferencias(userId as string, signal),
    enabled: Boolean(userId),
    // No reintentar en bucle; una consulta fallida se maneja como error, no
    // como "usuario sin preferencias".
    retry: 1,
    staleTime: 2 * 60 * 1000,
  });
}

/** Guarda las preferencias e invalida la caché para reflejar el cambio. */
export function useSavePreferencias(userId: string | undefined) {
  const qc = useQueryClient();
  return useMutation<void, Error, string[]>({
    mutationKey: ['preferencias', 'save', userId],
    mutationFn: (categorias) => savePreferencias(userId as string, categorias),
    onSuccess: (_data, categorias) => {
      // Deja la caché consistente con lo recién guardado.
      qc.setQueryData(['preferencias', userId], categorias);
    },
  });
}

