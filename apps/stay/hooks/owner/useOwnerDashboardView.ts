import { useMemo } from 'react';
import { useAuthStore } from '@stay/store';
import { useMisPropiedadesView } from './useMisPropiedadesView';
import { useMisEventosView } from './useMisEventosView';
import { t } from '@stay/i18n';

/**
 * Datos agregados del dashboard de propietario.
 *
 * Todo lo que se devuelve aquí es derivable de la API. Las métricas del mock
 * que no tienen origen (rendimiento %, nuevas este mes, próximos) se quedan
 * como texto estático en la vista.
 */
export function useOwnerDashboardView() {
  const nombre = useAuthStore((st) => st.usuario?.nombre);
  const propiedades = useMisPropiedadesView();
  const eventos = useMisEventosView();

  /**
   * Eventos que aún no han empezado, de más próximo a más lejano.
   * Se calcula sobre `raw` porque el view-model ya trae las fechas
   * formateadas como texto y no se pueden comparar.
   */
  const eventosProximos = useMemo(() => {
    const ahora = Date.now();
    return eventos.raw
      .filter((e) => {
        const inicio = new Date(e.fecha_hora_inicio).getTime();
        return !Number.isNaN(inicio) && inicio >= ahora;
      })
      .sort(
        (a, b) =>
          new Date(a.fecha_hora_inicio).getTime() -
          new Date(b.fecha_hora_inicio).getTime(),
      )
      .map((e) => e.id_evento);
  }, [eventos.raw]);

  /** Nº de eventos que empiezan en los próximos 7 días. */
  const proximosEstaSemana = useMemo(() => {
    const ahora = Date.now();
    const limite = ahora + 7 * 24 * 60 * 60 * 1000;
    return eventos.raw.filter((e) => {
      const inicio = new Date(e.fecha_hora_inicio).getTime();
      return !Number.isNaN(inicio) && inicio >= ahora && inicio <= limite;
    }).length;
  }, [eventos.raw]);

  const metricas = useMemo(() => {
    const conResenas = propiedades.items.filter((p) => p.reviews > 0);
    // Se promedia solo sobre las propiedades que tienen reseñas: incluir las
    // de 0 hundiría la media y mostraría un rating falso.
    const ratingPromedio =
      conResenas.length > 0
        ? conResenas.reduce((acc, p) => acc + p.rating, 0) / conResenas.length
        : 0;

    return {
      totalPropiedades: propiedades.items.length,
      totalEventos: eventos.items.length,
      totalResenas: propiedades.items.reduce((acc, p) => acc + p.reviews, 0),
      ratingPromedio,
    };
  }, [propiedades.items, eventos.items]);

  /** Los próximos eventos ya mapeados a view-model, en orden cronológico. */
  const proximos = useMemo(
    () =>
      eventosProximos
        .map((id) => eventos.items.find((e) => e.id === id))
        .filter((e): e is NonNullable<typeof e> => e != null),
    [eventosProximos, eventos.items],
  );

  return {
    nombre: nombre ?? t('owner.propietario'),
    propiedades,
    eventos,
    proximos,
    proximosEstaSemana,
    ...metricas,
    isLoading: propiedades.isLoading || eventos.isLoading,
    isError: propiedades.isError || eventos.isError,
    refetch: () => {
      void propiedades.refetch();
      void eventos.refetch();
    },
  };
}
