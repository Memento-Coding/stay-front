// Capa de API de categorías / preferencias de usuario.
// Los endpoints viven en el servicio del agente (EXPO_PUBLIC_AGENT_URL),
// no en la API principal, por eso se usan URLs absolutas con apiFetch.

import { apiFetch } from '@stay/query';
import { t } from '@stay/i18n';

const AGENT_URL =
  process.env.EXPO_PUBLIC_AGENT_URL ??
  'https://robf5bw32i.execute-api.us-east-2.amazonaws.com/dev';

/** Una categoría del catálogo global. */
export interface Categoria {
  slug: string;
  categoria: string;
  /** Términos alternativos usados para el filtro local de búsqueda. */
  terminos_busqueda?: string;
  origen?: string;
}

/**
 * Payload completo que devuelve GET /categorias/preferencias.
 * El campo `categorias` contiene los slugs ya guardados (puede ser vacío).
 */
export interface PreferenciasPayload {
  user_id: string;
  categorias: string[];
  created_at?: string;
  updated_at?: string;
}

/** Máximo de preferencias que acepta el backend (regla de negocio). */
export const MAX_PREFERENCIAS = 10;

// El GET /categorias envuelve el array en { categorias: [...] }.
type CategoriasResponse = Categoria[] | { categorias?: Categoria[] } | null;

/** Trae el catálogo completo de categorías disponibles. */
export function getCategorias(signal?: AbortSignal): Promise<Categoria[]> {
  return apiFetch<CategoriasResponse>(`${AGENT_URL}/categorias`, {
    method: 'GET',
    auth: false,
    signal,
  }).then((data) => {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.categorias)) return data.categorias;
    return [];
  });
}

/** Lee las preferencias ya guardadas de un usuario. Devuelve sólo el array de slugs. */
export function getPreferencias(
  userId: string,
  signal?: AbortSignal,
): Promise<string[]> {
  return apiFetch<PreferenciasRawResponse>(
    `${AGENT_URL}/categorias/preferencias?user_id=${encodeURIComponent(userId)}`,
    { method: 'GET', auth: false, signal },
  ).then(normalizePreferencias);
}

/**
 * Guarda las preferencias del usuario mediante PUT /categorias/preferencias.
 * Regla de negocio: rechaza en cliente si se superan MAX_PREFERENCIAS elementos.
 *
 * Se envían slugs y el backend los resuelve a **nombres canónicos**, que son
 * los que devuelve y persiste. Hay que propagar esa respuesta en lugar de
 * descartarla: el agente de itinerarios filtra por nombre canónico
 * (`categoria = ANY(:cats)`), así que cachear los slugs enviados dejaría la
 * caché local desalineada con el servidor y rompería ese filtro.
 */
export function savePreferencias(
  userId: string,
  categorias: string[],
): Promise<string[]> {
  if (categorias.length > MAX_PREFERENCIAS) {
    return Promise.reject(
      new Error(t('prefs.maxError', { max: MAX_PREFERENCIAS })),
    );
  }
  return apiFetch<PreferenciasRawResponse>(
    `${AGENT_URL}/categorias/preferencias`,
    {
      method: 'PUT',
      auth: false,
      body: { user_id: userId, categorias } satisfies {
        user_id: string;
        categorias: string[];
      },
    },
  ).then(normalizePreferencias);
}

// ---------------------------------------------------------------------------
// Normalización interna
// ---------------------------------------------------------------------------

// El GET de preferencias puede devolver varias shapes; normalizamos a string[].
type PreferenciasRawResponse =
  | string[]
  | PreferenciasPayload
  | { preferencias?: string[] }
  | null;

function normalizePreferencias(data: PreferenciasRawResponse): string[] {
  if (Array.isArray(data)) return data;
  if (data && 'categorias' in data && Array.isArray(data.categorias)) {
    return data.categorias;
  }
  if (data && 'preferencias' in data && Array.isArray(data.preferencias)) {
    return data.preferencias;
  }
  return [];
}
