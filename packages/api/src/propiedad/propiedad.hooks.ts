// Custom hooks (TanStack Query) del módulo Propiedades.

import { useQuery, useMutation, useQueryClient } from '@stay/query';
import { queryKeys } from '../queryKeys';
import type { UUID, DeleteResponse } from '../common.types';
import {
  getPropiedades,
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

/** Lista de propiedades no eliminadas. */
export function usePropiedades() {
  return useQuery<Propiedad[], Error>({
    queryKey: queryKeys.propiedades.lists(),
    queryFn: ({ signal }) => getPropiedades(signal),
  });
}

/** Crea una propiedad e invalida la lista. */
export function useCreatePropiedad() {
  const qc = useQueryClient();
  return useMutation<Propiedad, Error, CreatePropiedadRequest>({
    mutationKey: [...queryKeys.propiedades.all, 'create'],
    mutationFn: (body) => createPropiedad(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.propiedades.lists() });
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
      qc.invalidateQueries({ queryKey: queryKeys.propiedades.lists() });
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
      qc.invalidateQueries({ queryKey: queryKeys.propiedades.lists() });
      qc.removeQueries({ queryKey: queryKeys.propiedades.detail(idPropiedad) });
    },
  });
}
