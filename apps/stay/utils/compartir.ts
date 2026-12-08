import { Share } from 'react-native';
import { getIdioma, t } from '@stay/i18n';

/**
 * Compartir lugares y eventos como invitación a Stay.
 *
 * El enlace lleva a la página pública `/compartir` de stay-web
 * (https://www.stay-app.dev), que muestra lo compartido, abre la app con el
 * deep link `stay://evento/{id}` o `stay://place/{id}` y, si la persona aún no
 * tiene Stay, la invita a descargarla. El sitio es estático, así que el nombre
 * y el detalle viajan en la URL.
 */

const SHARE_BASE_URL = (
  process.env.EXPO_PUBLIC_SHARE_URL ?? 'https://www.stay-app.dev'
).replace(/\/+$/, '');

export type TipoCompartido = 'evento' | 'lugar';

export interface Compartible {
  tipo: TipoCompartido;
  id: string;
  nombre: string;
  /** Línea de contexto: fecha y hora del evento o dirección del lugar. */
  detalle?: string;
}

/** URL de invitación para un lugar o evento. */
export function enlaceInvitacion({ tipo, id, nombre, detalle }: Compartible): string {
  const params = [
    `t=${tipo}`,
    `id=${encodeURIComponent(id)}`,
    `n=${encodeURIComponent(nombre.slice(0, 120))}`,
    detalle ? `d=${encodeURIComponent(detalle.slice(0, 160))}` : '',
  ].filter(Boolean);
  // La página de invitación tiene versión en inglés en /en/share.
  const ruta = getIdioma() === 'en' ? '/en/share' : '/compartir';
  return `${SHARE_BASE_URL}${ruta}?${params.join('&')}`;
}

/** Texto del mensaje: qué se comparte, por qué abrirlo y el enlace. */
export function mensajeInvitacion(item: Compartible): string {
  const intro =
    item.tipo === 'evento'
      ? t('compartir.introEvento')
      : t('compartir.introLugar');
  return [
    intro,
    '',
    item.nombre,
    ...(item.detalle ? [item.detalle] : []),
    '',
    t('compartir.cierre'),
    enlaceInvitacion(item),
  ].join('\n');
}

/** Abre la hoja de compartir del sistema con la invitación. */
export function compartirEnStay(item: Compartible): void {
  Share.share({ message: mensajeInvitacion(item) }).catch(() => undefined);
}

// ---------------------------------------------------------------------------
// Deep link pendiente
// ---------------------------------------------------------------------------
// Si alguien abre un enlace compartido sin haber iniciado sesión, el layout
// raíz lo manda al login/onboarding. Guardamos la ruta para llevarlo a ella
// en cuanto llegue al home. Vive en memoria: basta para la misma sesión de
// la app, que es donde ocurre el registro/login.

let rutaPendiente: string | null = null;

/** true si la ruta es el detalle de un lugar o evento (destinos de un enlace). */
export function esRutaCompartible(pathname: string): boolean {
  return /^\/(evento|place)\/[^/]+$/.test(pathname);
}

export function guardarRutaPendiente(ruta: string): void {
  rutaPendiente = ruta;
}

/** Devuelve la ruta pendiente (si hay) y la olvida. */
export function tomarRutaPendiente(): string | null {
  const ruta = rutaPendiente;
  rutaPendiente = null;
  return ruta;
}
