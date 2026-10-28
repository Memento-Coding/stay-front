import {
  useMutation,
  useQueryClient,
} from '@stay/query';
import {
  createEvento,
  createPropiedadEvento,
  deleteEvento,
  queryKeys,
} from '@stay/api';
import type { CreateEventoRequest, Evento, UUID } from '@stay/api';

const FECHA_RE = /^\d{4}-\d{2}-\d{2}$/;
const HORA_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

/**
 * Parte una fecha del backend (`"2026-10-01T18:00:00.000Z"`) en los dos
 * campos del formulario. Se corta el string en vez de usar `Date` porque el
 * backend guarda hora local con sufijo `Z`: convertirla a la zona del
 * dispositivo la desplazaría 5 horas (ver `useMisEventosView.ts`).
 */
export function partirFecha(iso: string | undefined): { fecha: string; hora: string } {
  if (!iso) return { fecha: '', hora: '' };
  return { fecha: iso.slice(0, 10), hora: iso.slice(11, 16) };
}

/** Une los campos del formulario en el formato del contrato, sin `Z`. */
export function unirFecha(fecha: string, hora: string): string {
  return `${fecha.trim()}T${hora.trim()}:00`;
}

function fechaReal(fecha: string): boolean {
  if (!FECHA_RE.test(fecha)) return false;
  const [a, m, d] = fecha.split('-').map(Number);
  const date = new Date(Date.UTC(a!, m! - 1, d!));
  // Rechaza fechas como 2026-02-31, que `Date` desbordaría a marzo.
  return date.getUTCMonth() === m! - 1 && date.getUTCDate() === d;
}

export interface EventoFormValues {
  nombre: string;
  fechaInicio: string;
  horaInicio: string;
  fechaFin: string;
  horaFin: string;
}

export type EventoFormErrors = Partial<
  Record<keyof EventoFormValues | 'sedes', string>
>;

/**
 * Valida el formulario de evento. `exigirSedes` es `true` al crear: sin al
 * menos una propiedad vinculada el evento no tiene dueño (`POST /evento` no
 * lleva `id_propietario`) y no aparecería en ninguna lista.
 */
export function validarEvento(
  v: EventoFormValues,
  sedes: number,
  exigirSedes: boolean,
): EventoFormErrors {
  const errores: EventoFormErrors = {};
  if (!v.nombre.trim()) errores.nombre = 'El nombre es obligatorio.';

  // En móvil los valores salen del selector nativo y solo pueden faltar; el
  // mensaje de formato queda para la entrada manual de web.
  const errorFecha = (f: string, cual: string) =>
    !f.trim() ? `Elige la fecha de ${cual}.` : !fechaReal(f.trim()) ? 'Usa el formato AAAA-MM-DD.' : undefined;
  const errorHora = (h: string, cual: string) =>
    !h.trim() ? `Elige la hora de ${cual}.` : !HORA_RE.test(h.trim()) ? 'Usa el formato HH:MM (24 h).' : undefined;

  const ei = errorFecha(v.fechaInicio, 'inicio');
  const hi = errorHora(v.horaInicio, 'inicio');
  const ef = errorFecha(v.fechaFin, 'finalización');
  const hf = errorHora(v.horaFin, 'finalización');
  if (ei) errores.fechaInicio = ei;
  if (hi) errores.horaInicio = hi;
  if (ef) errores.fechaFin = ef;
  if (hf) errores.horaFin = hf;

  const formatosOk =
    !errores.fechaInicio && !errores.horaInicio && !errores.fechaFin && !errores.horaFin;
  // Mismo formato fijo en ambos lados: la comparación de strings es cronológica.
  if (
    formatosOk &&
    unirFecha(v.fechaFin, v.horaFin) <= unirFecha(v.fechaInicio, v.horaInicio)
  ) {
    errores.horaFin = 'La finalización debe ser posterior al inicio.';
  }

  if (exigirSedes && sedes === 0) {
    errores.sedes = 'Vincula el evento al menos a una propiedad.';
  }
  return errores;
}

interface CrearEventoVariables {
  body: CreateEventoRequest;
  sedes: UUID[];
}

export interface CrearEventoResultado {
  evento: Evento;
  /** Sedes cuyo `POST /propiedad-evento` falló. */
  sedesFallidas: UUID[];
}

/**
 * Crea un evento y lo vincula a sus propiedades.
 *
 * No reutiliza `useCreateEvento`: ese hook invalida en cuanto responde el
 * `POST /evento`, y la lista por propietario se recargaría antes de que
 * exista el vínculo, sin el evento nuevo. Aquí se invalida al final.
 *
 * Si no se puede vincular a ninguna sede, se borra el evento recién creado
 * para no dejarlo huérfano e invisible, y se propaga el error.
 */
export function useCrearEventoConSedes() {
  const qc = useQueryClient();
  return useMutation<CrearEventoResultado, Error, CrearEventoVariables>({
    mutationKey: [...queryKeys.eventos.all, 'create-con-sedes'],
    mutationFn: async ({ body, sedes }) => {
      const evento = await createEvento(body);
      const resultados = await Promise.allSettled(
        sedes.map((id_propiedad) =>
          createPropiedadEvento({ id_propiedad, id_evento: evento.id_evento }),
        ),
      );
      const sedesFallidas = sedes.filter(
        (_id, i) => resultados[i]?.status === 'rejected',
      );

      if (sedesFallidas.length === sedes.length) {
        await deleteEvento(evento.id_evento).catch(() => undefined);
        throw new Error(
          'No se pudo vincular el evento a ninguna propiedad. Inténtalo de nuevo.',
        );
      }
      return { evento, sedesFallidas };
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: queryKeys.eventos.all });
    },
  });
}
