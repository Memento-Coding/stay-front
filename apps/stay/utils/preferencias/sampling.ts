import type { Categoria } from './api';

/** Baraja una copia del arreglo (Fisher–Yates). No muta el original. */
function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

/** Cuántas categorías se muestran por tanda. */
export const SAMPLE_SIZE = 20;

/**
 * Devuelve un orden barajado y sin duplicados (por slug) del catálogo.
 * Se calcula una sola vez por sesión y de ahí se paginan tandas de 20,
 * así las opciones quedan estables y "Explorar más" solo avanza la ventana.
 */
export function buildShuffledPool(categorias: Categoria[]): Categoria[] {
  const seen = new Set<string>();
  const unique = categorias.filter((cat) => {
    const key = cat.slug || cat.categoria;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return shuffle(unique);
}

/**
 * Toma una ventana de SAMPLE_SIZE a partir de `offset`, dando la vuelta
 * de forma circular si se llega al final del pool.
 */
export function sampleWindow(pool: Categoria[], offset: number): Categoria[] {
  if (pool.length <= SAMPLE_SIZE) return pool;
  const start = offset % pool.length;
  const end = start + SAMPLE_SIZE;
  if (end <= pool.length) return pool.slice(start, end);
  // Envuelve al inicio para completar la ventana.
  return [...pool.slice(start), ...pool.slice(0, end - pool.length)];
}
