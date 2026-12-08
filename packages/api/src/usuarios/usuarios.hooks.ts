// Custom hooks (TanStack Query) del módulo Usuarios.
// Exponen estados loading/error/success/data y gestionan la invalidación
// de caché tras las mutaciones.

import { useQuery, useMutation, useQueryClient } from '@stay/query';
import { queryKeys } from '../queryKeys';
import type { UUID, DeleteResponse } from '../common.types';
import {
  getUsuarios,
  getUsuario,
  createUsuario,
  updateUsuario,
  deleteUsuario,
} from './usuarios.service';
import type {
  Usuario,
  CreateUsuarioRequest,
  UpdateUsuarioRequest,
  UsuarioMessageResponse,
} from './usuarios.types';

/** Lista de usuarios no eliminados. */
export function useUsuarios() {
  return useQuery<Usuario[], Error>({
    queryKey: queryKeys.usuarios.lists(),
    queryFn: ({ signal }) => getUsuarios(signal),
  });
}

/** Detalle de un usuario por ID. Deshabilitado si no hay id. */
export function useUsuario(id: UUID | undefined) {
  return useQuery<Usuario, Error>({
    queryKey: queryKeys.usuarios.detail(id ?? ''),
    queryFn: ({ signal }) => getUsuario(id as UUID, signal),
    enabled: Boolean(id),
  });
}

/** Crea un usuario e invalida la lista. */
export function useCreateUsuario() {
  const qc = useQueryClient();
  return useMutation<Usuario, Error, CreateUsuarioRequest>({
    mutationKey: [...queryKeys.usuarios.all, 'create'],
    mutationFn: (body) => createUsuario(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.usuarios.lists() });
    },
  });
}

interface UpdateUsuarioVariables {
  id: UUID;
  body: UpdateUsuarioRequest;
}

/** Actualiza un usuario e invalida lista + detalle. */
export function useUpdateUsuario() {
  const qc = useQueryClient();
  return useMutation<UsuarioMessageResponse, Error, UpdateUsuarioVariables>({
    mutationKey: [...queryKeys.usuarios.all, 'update'],
    mutationFn: ({ id, body }) => updateUsuario(id, body),
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: queryKeys.usuarios.lists() });
      qc.invalidateQueries({ queryKey: queryKeys.usuarios.detail(id) });
    },
  });
}

/** Borrado lógico de un usuario e invalidación de la lista. */
export function useDeleteUsuario() {
  const qc = useQueryClient();
  return useMutation<DeleteResponse, Error, UUID>({
    mutationKey: [...queryKeys.usuarios.all, 'delete'],
    mutationFn: (id) => deleteUsuario(id),
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: queryKeys.usuarios.lists() });
      qc.removeQueries({ queryKey: queryKeys.usuarios.detail(id) });
    },
  });
}
