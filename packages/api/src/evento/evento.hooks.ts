// Custom hooks (TanStack Query) del módulo Eventos.

import { useQuery, useMutation, useQueryClient } from '@stay/query';
import { queryKeys } from '../queryKeys';
import type { UUID, DeleteResponse } from '../common.types';
import {
  getEventos,
  getEventosPorPropietario,
  getEvento,
  createEvento,
  updateEvento,
  deleteEvento,
} from './evento.service';
import type {
  Evento,
  EventoMessageResponse,
  CreateEventoRequest,
  UpdateEventoRequest,
} from './evento.types';

/** Lista de eventos. */
export function useEventos() {
  return useQuery<Evento[], Error>({
    queryKey: queryKeys.eventos.lists(),
    queryFn: ({ signal }) => getEventos(signal),
  });
}

/**
 * Eventos de un propietario. Deshabilitado si no hay id.
 * Es la única vía: `Evento` no expone `id_propietario`.
 */
export function useEventosPorPropietario(idPropietario: UUID | undefined) {
  return useQuery<Evento[], Error>({
    queryKey: queryKeys.eventos.porPropietario(idPropietario ?? ''),
    queryFn: ({ signal }) =>
      getEventosPorPropietario(idPropietario as UUID, signal),
    enabled: Boolean(idPropietario),
  });
}

/** Detalle de un evento por ID. */
export function useEvento(id: UUID | undefined) {
  return useQuery<Evento, Error>({
    queryKey: queryKeys.eventos.detail(id ?? ''),
    queryFn: ({ signal }) => getEvento(id as UUID, signal),
    enabled: Boolean(id),
  });
}

/** Crea un evento e invalida la lista. */
export function useCreateEvento() {
  const qc = useQueryClient();
  return useMutation<Evento, Error, CreateEventoRequest>({
    mutationKey: [...queryKeys.eventos.all, 'create'],
    mutationFn: (body) => createEvento(body),
    onSuccess: () => {
      // `all` y no `lists()`: cubre también las listas por propietario.
      qc.invalidateQueries({ queryKey: queryKeys.eventos.all });
    },
  });
}

interface UpdateEventoVariables {
  id: UUID;
  body: UpdateEventoRequest;
}

/** Actualiza un evento e invalida lista + detalle. */
export function useUpdateEvento() {
  const qc = useQueryClient();
  return useMutation<EventoMessageResponse, Error, UpdateEventoVariables>({
    mutationKey: [...queryKeys.eventos.all, 'update'],
    mutationFn: ({ id, body }) => updateEvento(id, body),
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: queryKeys.eventos.all });
      qc.invalidateQueries({ queryKey: queryKeys.eventos.detail(id) });
    },
  });
}

/** Borrado lógico de un evento e invalidación de la lista. */
export function useDeleteEvento() {
  const qc = useQueryClient();
  return useMutation<DeleteResponse, Error, UUID>({
    mutationKey: [...queryKeys.eventos.all, 'delete'],
    mutationFn: (id) => deleteEvento(id),
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: queryKeys.eventos.all });
      qc.removeQueries({ queryKey: queryKeys.eventos.detail(id) });
    },
  });
}
