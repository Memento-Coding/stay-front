import { useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@stay/query';
import {
  getCategorias,
  getPreferencias,
  savePreferencias,
  type Categoria,
  type PreferenciasPayload,
} from './api';
import { aGustos, categoriasPreferidas } from './gustos';

export type { PreferenciasPayload };

/**
 * Catálogo completo de categorías (68, ~1 s). Es un catálogo casi estático,
 * así que se pide una vez por sesión y lo comparten home y explorar.
 */
export function useCategorias() {
  return useQuery<Categoria[]>({
    queryKey: ['categorias'],
    queryFn: ({ signal }) => getCategorias(signal),
    staleTime: 24 * 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000,
  });
}

/**
 * Catálogo con las preferencias del usuario primero. Cada gusto se traduce a las
 * categorías del catálogo que le corresponden.
 */
export function useCategoriasOrdenadas(userId: string | undefined) {
  const catalogo = useCategorias();
  const preferencias = usePreferencias(userId);

  const items = useMemo(() => {
    const lista = catalogo.data ?? [];
    const preferida = categoriasPreferidas(preferencias.data ?? []);
    const esPreferida = (c: Categoria) => preferida(c.slug) || preferida(c.categoria);
    return [...lista.filter(esPreferida), ...lista.filter((c) => !esPreferida(c))];
  }, [catalogo.data, preferencias.data]);

  return {
    items,
    isLoading: catalogo.isLoading,
    isError: catalogo.isError,
    refetch: catalogo.refetch,
  };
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

/** Gustos turísticos del usuario, ya traducidos de versiones anteriores. */
export function useGustos(userId: string | undefined) {
  const consulta = usePreferencias(userId);
  const gustos = useMemo(() => aGustos(consulta.data ?? []), [consulta.data]);
  return { gustos, isLoading: consulta.isLoading };
}

/**
 * Guarda las preferencias y deja la caché alineada con el servidor.
 *
 * Se cachea la **respuesta** (nombres canónicos que persiste el backend), no
 * los slugs enviados: el agente de itinerarios filtra por nombre canónico.
 */
export function useSavePreferencias(userId: string | undefined) {
  const qc = useQueryClient();
  return useMutation<string[], Error, string[]>({
    mutationKey: ['preferencias', 'save', userId],
    mutationFn: (categorias) => savePreferencias(userId as string, categorias),
    onSuccess: (canonicas) => {
      qc.setQueryData(['preferencias', userId], canonicas);
    },
  });
}

