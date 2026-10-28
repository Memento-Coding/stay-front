// Custom hooks (TanStack Query) del módulo Propiedades.

import { useQuery, useMutation, useQueryClient } from '@stay/query';
import { queryKeys } from '../queryKeys';
import type { UUID, DeleteResponse } from '../common.types';
import {
  getPropiedades,
  getPropiedadesPorNombre,
  createPropiedad,
  updatePropiedad,
  deletePropiedad,
} from './propiedad.service';
import type {
  Propiedad,
  PropiedadMessageResponse,
  CreatePropiedadRequest,
  UpdatePropiedadRequest,
} from './propiedad.types';

/**
 * Lista de propiedades no eliminadas.
 *
 * El backend no pagina ni filtra: devuelve el catálogo completo (~5000
 * registros, ~1.9 MB, ~6 s). Por eso se cachea mucho más tiempo que el
 * `staleTime` global de 1 minuto: refetchearlo es caro y los datos cambian
 * poco. Para buscar, usar `usePropiedadesPorNombre` (server-side).
 */
export function usePropiedades() {
  return useQuery<Propiedad[], Error>({
    queryKey: queryKeys.propiedades.lists(),
    queryFn: ({ signal }) => getPropiedades(signal),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
}

/**
 * Búsqueda de propiedades por nombre (match parcial server-side).
 * Deshabilitada mientras el término esté vacío.
 */
export function usePropiedadesPorNombre(nombre: string | undefined) {
  const termino = nombre?.trim() ?? '';
  return useQuery<Propiedad[], Error>({
    queryKey: queryKeys.propiedades.porNombre(termino),
    queryFn: ({ signal }) => getPropiedadesPorNombre(termino, signal),
    enabled: termino.length > 0,
    staleTime: 5 * 60 * 1000,
  });
}

/** Crea una propiedad e invalida la lista. */
export function useCreatePropiedad() {
  const qc = useQueryClient();
  return useMutation<Propiedad, Error, CreatePropiedadRequest>({
    mutationKey: [...queryKeys.propiedades.all, 'create'],
    mutationFn: (body) => createPropiedad(body),
    onSuccess: (creada) => {
      // Se inserta ya en la caché: el refetch de la lista completa tarda ~6 s
      // y, sin esto, la propiedad nueva no aparecería hasta que termine.
      qc.setQueryData<Propiedad[]>(queryKeys.propiedades.lists(), (prev) =>
        prev ? [creada, ...prev] : prev,
      );
      // `all` y no `lists()`: cubre también las búsquedas por nombre.
      qc.invalidateQueries({ queryKey: queryKeys.propiedades.all });
    },
  });
}

interface UpdatePropiedadVariables {
  idPropiedad: UUID;
  body: UpdatePropiedadRequest;
}

/** Actualiza una propiedad e invalida lista + detalle. */
export function useUpdatePropiedad() {
  const qc = useQueryClient();
  return useMutation<PropiedadMessageResponse, Error, UpdatePropiedadVariables>({
    mutationKey: [...queryKeys.propiedades.all, 'update'],
    mutationFn: ({ idPropiedad, body }) => updatePropiedad(idPropiedad, body),
    onSuccess: (_data, { idPropiedad }) => {
      qc.invalidateQueries({ queryKey: queryKeys.propiedades.all });
      qc.invalidateQueries({
        queryKey: queryKeys.propiedades.detail(idPropiedad),
      });
    },
  });
}

/** Borrado lógico de una propiedad e invalidación de la lista. */
export function useDeletePropiedad() {
  const qc = useQueryClient();
  return useMutation<DeleteResponse, Error, UUID>({
    mutationKey: [...queryKeys.propiedades.all, 'delete'],
    mutationFn: (idPropiedad) => deletePropiedad(idPropiedad),
    onSuccess: (_data, idPropiedad) => {
      qc.invalidateQueries({ queryKey: queryKeys.propiedades.all });
      qc.removeQueries({ queryKey: queryKeys.propiedades.detail(idPropiedad) });
    },
  });
}
