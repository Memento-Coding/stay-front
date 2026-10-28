import { useMutation, useQueryClient, ApiError } from '@stay/query';
import {
  updateCalificacion,
  createPropiedadCalificacion,
  createEventoCalificacion,
  useCalificacionesDeEvento,
  useEventosPorPropietario,
  queryKeys,
} from '@stay/api';
import type { Calificacion, CantidadEstrellas, UUID } from '@stay/api';
import { useAuthStore } from '@stay/store';

export type ObjetivoCalificacion =
  | { tipo: 'lugar'; id: UUID; idPropietario?: UUID }
  | { tipo: 'evento'; id: UUID };

interface CalificarVariables {
  estrellas: CantidadEstrellas;
  comentario: string;
  /** Si existe, se edita con PUT en vez de crear una nueva. */
  existente?: Calificacion;
}

function mensajeError(e: unknown): string {
  // Sin red, o un 4xx con el motivo del backend (ya viene en español).
  if (e instanceof ApiError && (e.status === 0 || (e.status >= 400 && e.status < 500)) && e.message) {
    return e.message;
  }
  return 'No se pudo publicar la reseña. Inténtalo de nuevo.';
}

/**
 * Publica (o edita) la reseña del usuario actual sobre una propiedad o evento.
 *
 * Crear es una sola llamada: `POST /propiedad-calificacion` o
 * `/evento-calificacion` crean la calificación ya asociada. Un
 * `POST /calificacion` previo dejaría una reseña huérfana que no suma al
 * promedio. Editar sí va contra `PUT /calificacion/{id}`.
 */
export function useCalificar(objetivo: ObjetivoCalificacion) {
  const qc = useQueryClient();
  const idCliente = useAuthStore((st) => st.usuario?.id_usuario);

  return useMutation<void, Error, CalificarVariables>({
    mutationKey: [...queryKeys.calificaciones.all, 'calificar', objetivo.tipo, objetivo.id],
    mutationFn: async ({ estrellas, comentario, existente }) => {
      const texto = comentario.trim();
      try {
        if (existente) {
          await updateCalificacion(existente.id_calificacion, {
            cantidad_estrellas: estrellas,
            ...(texto ? { comentario: texto } : {}),
          });
          return;
        }
        if (!idCliente) throw new Error('Inicia sesión para calificar.');

        const resena = {
          id_cliente: idCliente,
          cantidad_estrellas: estrellas,
          ...(texto ? { comentario: texto } : {}),
        };
        if (objetivo.tipo === 'lugar') {
          await createPropiedadCalificacion({ id_propiedad: objetivo.id, ...resena });
        } else {
          await createEventoCalificacion({ id_evento: objetivo.id, ...resena });
        }
      } catch (e) {
        throw new Error(e instanceof Error && !(e instanceof ApiError) ? e.message : mensajeError(e));
      }
    },
    onSettled: () => {
      // El backend recalcula `calificacion_promedio` / `total_calificaciones`.
      qc.invalidateQueries({ queryKey: queryKeys.propiedades.all });
      qc.invalidateQueries({ queryKey: queryKeys.eventos.all });
      if (objetivo.tipo === 'evento') {
        qc.invalidateQueries({ queryKey: queryKeys.eventoCalificacion.byEvento(objetivo.id) });
      }
    },
  });
}

/**
 * Reseñas de un evento. `GET /evento-calificacion/{id}` responde 404 cuando
 * el evento aún no tiene ninguna: eso es «sin reseñas», no un error.
 * Las de una propiedad no se pueden listar (no existe el GET).
 */
export function useResenasEvento(idEvento: UUID | undefined) {
  const query = useCalificacionesDeEvento(idEvento);
  const sinResenas = query.error instanceof ApiError && query.error.status === 404;
  return {
    resenas: Array.isArray(query.data) ? query.data : [],
    isLoading: query.isLoading,
    isError: query.isError && !sinResenas,
    refetch: query.refetch,
  };
}

/**
 * Si el usuario actual puede calificar el objetivo. Un propietario no puede
 * calificar sus propias propiedades ni sus eventos (estos le pertenecen a
 * través de sus propiedades, vía `/eventos/propietario/{id}`).
 */
export function usePermisoCalificar(objetivo: ObjetivoCalificacion): {
  puede: boolean;
  motivo?: string;
  comprobando: boolean;
} {
  const usuario = useAuthStore((st) => st.usuario);
  const esPropietario = usuario?.rol === 'Propietario';
  const susEventos = useEventosPorPropietario(
    esPropietario && objetivo.tipo === 'evento' ? usuario?.id_usuario : undefined,
  );

  if (!usuario) return { puede: false, motivo: 'Inicia sesión para calificar.', comprobando: false };
  if (!usuario.rol) {
    return { puede: false, motivo: 'Elige tu tipo de cuenta para poder calificar.', comprobando: false };
  }
  if (objetivo.tipo === 'lugar' && objetivo.idPropietario === usuario.id_usuario) {
    return { puede: false, motivo: 'No puedes calificar tus propias propiedades.', comprobando: false };
  }
  if (esPropietario && objetivo.tipo === 'evento') {
    if (susEventos.isLoading) return { puede: false, comprobando: true };
    if ((susEventos.data ?? []).some((e) => e.id_evento === objetivo.id)) {
      return { puede: false, motivo: 'No puedes calificar tus propios eventos.', comprobando: false };
    }
  }
  return { puede: true, comprobando: false };
}
