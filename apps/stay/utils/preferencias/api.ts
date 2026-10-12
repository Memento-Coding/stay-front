// Capa de API de categorías / preferencias de usuario.
// Los endpoints viven en el servicio del agente (EXPO_PUBLIC_AGENT_URL),
// no en la API principal, por eso se usan URLs absolutas con apiFetch.

import { apiFetch } from '@stay/query';

const AGENT_URL =
  process.env.EXPO_PUBLIC_AGENT_URL ??
  'https://robf5bw32i.execute-api.us-east-2.amazonaws.com/dev';

/** Una categoría del catálogo. */
export interface Categoria {
  slug: string;
  categoria: string;
  terminos_busqueda?: string;
  origen?: string;
}

/** Máximo de preferencias que acepta el backend. */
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

/** Lee las preferencias ya guardadas de un usuario. */
export function getPreferencias(
  userId: string,
  signal?: AbortSignal,
): Promise<string[]> {
  return apiFetch<PreferenciasResponse>(
    `${AGENT_URL}/categorias/preferencias?user_id=${encodeURIComponent(userId)}`,
    { method: 'GET', auth: false, signal },
  ).then(normalizePreferencias);
}

/** Guarda las preferencias del usuario (máximo 10, lo valida el backend). */
export function savePreferencias(
  userId: string,
  categorias: string[],
): Promise<void> {
  return apiFetch<unknown>(`${AGENT_URL}/categorias/preferencias`, {
    method: 'PUT',
    auth: false,
    body: { user_id: userId, categorias },
  }).then(() => undefined);
}

// El GET de preferencias puede devolver varias formas; normalizamos a string[].
type PreferenciasResponse =
  | string[]
  | { categorias?: string[]; preferencias?: string[] }
  | null;

function normalizePreferencias(data: PreferenciasResponse): string[] {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.categorias)) return data.categorias;
  if (data && Array.isArray(data.preferencias)) return data.preferencias;
  return [];
}
