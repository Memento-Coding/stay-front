import type { ImageSourcePropType } from 'react-native';
import { usePropiedades } from '@stay/api';
import type { Propiedad } from '@stay/api';

// Imagen de respaldo cuando la propiedad no tiene `foto`.
const FALLBACK_IMAGE: ImageSourcePropType = {
  uri: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
};

/**
 * Forma que consumen las tarjetas de la UI (Event/Experience/Similar cards).
 * Mapea los campos del backend a las props visuales existentes.
 */
export interface PropiedadCardVM {
  id: string;
  title: string;
  address: string;
  description: string;
  image: ImageSourcePropType;
}

/** Convierte una Propiedad del API en el view-model de tarjeta. */
export function toPropiedadCard(p: Propiedad): PropiedadCardVM {
  return {
    id: p.id_propiedad,
    title: p.nombre,
    address: p.direccion,
    description: p.descripcion ?? '',
    image: p.foto ? { uri: p.foto } : FALLBACK_IMAGE,
  };
}

/**
 * Hook de vista para las propiedades. Envuelve usePropiedades() de @stay/api
 * y expone los datos ya mapeados a las props de las tarjetas, además de los
 * estados de carga/error/refresco. Tolera arrays vacíos y errores HTTP.
 */
export function usePropiedadesView() {
  const query = usePropiedades();
  const raw = Array.isArray(query.data) ? query.data : [];
  const items: PropiedadCardVM[] = raw.map(toPropiedadCard);

  return {
    items,
    /** Datos crudos del API por si la vista necesita más campos. */
    raw,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error ?? null,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
}
