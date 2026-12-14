import { t, type ClaveTraduccion } from '@stay/i18n';

/**
 * Los 12 gustos turísticos que ofrece la app. Son una lista cerrada: el catálogo
 * completo del backend (68 categorías) sigue usándose en Inicio y Explorar.
 *
 * `nombre` es lo que se guarda y lo que entiende el agente, así que no se traduce
 * ni se cambia sin cambiarlo también en infra-stay (agente/seleccion.py).
 */
export interface Gusto {
  slug: string;
  emoji: string;
  nombre: string;
  etiqueta: ClaveTraduccion;
  /** Categorías del catálogo que corresponden a este gusto. */
  categorias: readonly string[];
}

export const GUSTOS: readonly Gusto[] = [
  { slug: 'restaurantes', emoji: '🍽️', nombre: 'Restaurantes', etiqueta: 'gustos.restaurantes', categorias: ['restaurante', 'restaurante o bar'] },
  { slug: 'comida-rapida', emoji: '🍔', nombre: 'Comida rápida', etiqueta: 'gustos.comidaRapida', categorias: ['comida rápida'] },
  { slug: 'cafeterias', emoji: '☕', nombre: 'Cafeterías', etiqueta: 'gustos.cafeterias', categorias: ['cafetería'] },
  { slug: 'panaderias', emoji: '🥐', nombre: 'Panaderías', etiqueta: 'gustos.panaderias', categorias: ['panadería'] },
  { slug: 'bares', emoji: '🍻', nombre: 'Bares y vida nocturna', etiqueta: 'gustos.bares', categorias: ['bar'] },
  { slug: 'hoteles', emoji: '🏨', nombre: 'Hoteles', etiqueta: 'gustos.hoteles', categorias: ['hotel'] },
  { slug: 'rural', emoji: '🏡', nombre: 'Fincas y alojamiento rural', etiqueta: 'gustos.rural', categorias: [] },
  { slug: 'naturaleza', emoji: '🌳', nombre: 'Parques, balnearios y naturaleza', etiqueta: 'gustos.naturaleza', categorias: [] },
  { slug: 'recreacion', emoji: '🎱', nombre: 'Recreación', etiqueta: 'gustos.recreacion', categorias: ['recreación y esparcimiento', 'entretenimiento'] },
  { slug: 'deporte', emoji: '💪', nombre: 'Deporte', etiqueta: 'gustos.deporte', categorias: ['instalaciones deportivas'] },
  { slug: 'espectaculos', emoji: '🎭', nombre: 'Teatro, cine y espectáculos', etiqueta: 'gustos.espectaculos', categorias: ['espectáculos en vivo'] },
  { slug: 'agencias', emoji: '🧳', nombre: 'Agencias y operadores turísticos', etiqueta: 'gustos.agencias', categorias: ['agencia de viajes'] },
];

/** Mínimo de gustos para que el plan salga variado. */
export const MIN_GUSTOS = 3;

// Compara sin tildes, mayúsculas ni signos: sirve para nombres y para slugs.
const plano = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const POR_NOMBRE = new Map<string, Gusto>(
  GUSTOS.flatMap((g) => [g.nombre, ...g.categorias].map((n) => [plano(n), g] as const)),
);

/**
 * Convierte las preferencias guardadas en nombres de gusto. Quien eligió en una
 * versión anterior tiene categorías del catálogo: las turísticas se traducen a su
 * gusto y las demás (farmacia, ferretería…) se descartan.
 */
export function aGustos(preferencias: readonly string[]): string[] {
  const nombres = preferencias.flatMap((p) => POR_NOMBRE.get(plano(p))?.nombre ?? []);
  return [...new Set(nombres)];
}

/** Nombre visible, en el idioma de la app. Si no es un gusto, se deja igual. */
export function etiquetaGusto(nombre: string): string {
  const gusto = GUSTOS.find((g) => g.nombre === nombre);
  return gusto ? t(gusto.etiqueta) : nombre;
}

/** Como `etiquetaGusto`, con el emoji delante. Para chips y tarjetas. */
export function gustoConEmoji(nombre: string): string {
  const gusto = GUSTOS.find((g) => g.nombre === nombre);
  return gusto ? `${gusto.emoji} ${t(gusto.etiqueta)}` : nombre;
}

/** Categorías del catálogo (nombre plano) que corresponden a las preferencias. */
export function categoriasPreferidas(preferencias: readonly string[]): (nombre: string) => boolean {
  const elegidos = new Set(aGustos(preferencias));
  const planas = new Set(preferencias.map(plano));
  return (nombre) => {
    const gusto = POR_NOMBRE.get(plano(nombre));
    return planas.has(plano(nombre)) || (gusto !== undefined && elegidos.has(gusto.nombre));
  };
}
