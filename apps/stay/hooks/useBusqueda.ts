import { useMemo } from 'react';
import { usePropiedadesView, type PropiedadCardVM } from './usePropiedadesView';
import { useEventosView, type EventoCardVM } from './useEventosView';
import type { Categoria } from '../utils/preferencias/api';
import { buscarEnIndice, normalizarTexto, terminosDeCategoria, type Indexado } from '../utils/busqueda';

export type TipoResultado = 'todo' | 'lugar' | 'evento';

export type ResultadoBusqueda =
  | { tipo: 'lugar'; id: string; item: PropiedadCardVM }
  | { tipo: 'evento'; id: string; item: EventoCardVM };

interface Opciones {
  consulta: string;
  tipo: TipoResultado;
  /** Si hay categoría, el elemento debe mencionar alguno de sus términos. */
  categoria?: Categoria | null;
}

/**
 * Búsqueda local sobre el catálogo ya cargado. El backend no sirve: su
 * `GET /propiedad/nombre/{q}` responde 404 si hay espacios, solo busca por
 * nombre y no cubre eventos. Con ~5000 elementos indexados una vez, cada
 * búsqueda tarda unos milisegundos.
 */
export function useBusqueda({ consulta, tipo, categoria }: Opciones) {
  const propiedades = usePropiedadesView();
  const eventos = useEventosView();

  const indice = useMemo<Indexado<ResultadoBusqueda>[]>(() => {
    const evts: Indexado<ResultadoBusqueda>[] = eventos.items.map((item) => ({
      resultado: { tipo: 'evento', id: item.id, item },
      tipo: 'evento',
      titulo: normalizarTexto(item.title),
      resto: normalizarTexto(item.subtitle),
    }));
    const lugares: Indexado<ResultadoBusqueda>[] = propiedades.items.map((item) => ({
      resultado: { tipo: 'lugar', id: item.id, item },
      tipo: 'lugar',
      titulo: normalizarTexto(item.title),
      resto: normalizarTexto(`${item.address} ${item.description}`),
    }));
    // Eventos primero: son pocos y fáciles de perder entre miles de lugares.
    return [...evts, ...lugares];
  }, [propiedades.items, eventos.items]);

  const terminos = useMemo(() => (categoria ? terminosDeCategoria(categoria) : []), [categoria]);

  const resultados = useMemo(
    () => buscarEnIndice(indice, consulta, tipo, terminos),
    [indice, consulta, tipo, terminos],
  );

  return {
    resultados,
    isLoading: propiedades.isLoading || eventos.isLoading,
    isError: propiedades.isError && eventos.isError,
    errorParcial: propiedades.isError !== eventos.isError,
    refetch: () => {
      propiedades.refetch();
      eventos.refetch();
    },
    isRefetching: propiedades.isRefetching || eventos.isRefetching,
  };
}
