// Custom hooks (TanStack Query) del módulo Roles.

import { useQuery, useMutation, useQueryClient } from '@stay/query';
import { queryKeys } from '../queryKeys';
import type { UUID, DeleteResponse } from '../common.types';
import {
  getRoles,
  getRol,
  createRol,
  updateRol,
  deleteRol,
} from './roles.service';
import type { Rol, CreateRolRequest, UpdateRolRequest } from './roles.types';

/** Lista de roles. */
export function useRoles() {
  return useQuery<Rol[], Error>({
    queryKey: queryKeys.roles.lists(),
    queryFn: ({ signal }) => getRoles(signal),
  });
}

/** Detalle de un rol por ID. */
export function useRol(id: UUID | undefined) {
  return useQuery<Rol, Error>({
    queryKey: queryKeys.roles.detail(id ?? ''),
    queryFn: ({ signal }) => getRol(id as UUID, signal),
    enabled: Boolean(id),
  });
}

/** Crea un rol e invalida la lista. */
export function useCreateRol() {
  const qc = useQueryClient();
  return useMutation<Rol, Error, CreateRolRequest>({
    mutationKey: [...queryKeys.roles.all, 'create'],
    mutationFn: (body) => createRol(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.roles.lists() });
    },
  });
}

interface UpdateRolVariables {
  id: UUID;
  body: UpdateRolRequest;
}

/** Actualiza un rol e invalida lista + detalle. */
export function useUpdateRol() {
  const qc = useQueryClient();
  return useMutation<Rol, Error, UpdateRolVariables>({
    mutationKey: [...queryKeys.roles.all, 'update'],
    mutationFn: ({ id, body }) => updateRol(id, body),
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: queryKeys.roles.lists() });
      qc.invalidateQueries({ queryKey: queryKeys.roles.detail(id) });
    },
  });
}

/** Borrado lógico de un rol e invalidación de la lista. */
export function useDeleteRol() {
  const qc = useQueryClient();
  return useMutation<DeleteResponse, Error, UUID>({
    mutationKey: [...queryKeys.roles.all, 'delete'],
    mutationFn: (id) => deleteRol(id),
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: queryKeys.roles.lists() });
      qc.removeQueries({ queryKey: queryKeys.roles.detail(id) });
    },
  });
}
