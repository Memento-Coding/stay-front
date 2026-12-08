import { useCallback } from 'react';
import { es } from './locales/es';
import { en } from './locales/en';
import { getIdioma, localeDe, resolverIdioma, useI18nStore, type Idioma } from './i18nStore';

/** Forma de los diccionarios: la define el español; el inglés debe cumplirla. */
type Hojas<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : Hojas<T[K], `${P}${K}.`>;
}[keyof T & string];

export type ClaveTraduccion = Hojas<typeof es>;
export type Variables = Record<string, string | number>;

const DICCIONARIOS = { es, en } as const;

function buscar(dic: unknown, clave: string): string | undefined {
  let nodo: unknown = dic;
  for (const parte of clave.split('.')) {
    if (nodo == null || typeof nodo !== 'object') return undefined;
    nodo = (nodo as Record<string, unknown>)[parte];
  }
  return typeof nodo === 'string' ? nodo : undefined;
}

export function traducir(idioma: Idioma, clave: ClaveTraduccion, vars?: Variables): string {
  const texto = buscar(DICCIONARIOS[idioma], clave) ?? buscar(es, clave) ?? clave;
  if (!vars) return texto;
  return texto.replace(/\{\{(\w+)\}\}/g, (_, k: string) =>
    vars[k] === undefined ? `{{${k}}}` : String(vars[k]),
  );
}

/** Traducción fuera de componentes (usa el idioma vigente en ese momento). */
export function t(clave: ClaveTraduccion, vars?: Variables): string {
  return traducir(getIdioma(), clave, vars);
}

/** Idioma efectivo; los componentes que lo usan se re-renderizan al cambiarlo. */
export function useIdioma(): Idioma {
  const modo = useI18nStore((s) => s.modo);
  return resolverIdioma(modo);
}

export function useLocale(): string {
  return localeDe(useIdioma());
}

/** `const t = useT();` en componentes: re-renderiza al cambiar el idioma. */
export function useT(): (clave: ClaveTraduccion, vars?: Variables) => string {
  const idioma = useIdioma();
  return useCallback((clave, vars) => traducir(idioma, clave, vars), [idioma]);
}

const formatos = new Map<string, Intl.DateTimeFormat>();

/**
 * Intl.DateTimeFormat del idioma vigente (se cachea por idioma y opciones).
 * Úsalo en lugar de `new Intl.DateTimeFormat('es-CO', …)` a nivel de módulo.
 */
export function formatoFecha(opciones: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const locale = localeDe(getIdioma());
  const clave = `${locale}|${JSON.stringify(opciones)}`;
  let f = formatos.get(clave);
  if (!f) {
    f = new Intl.DateTimeFormat(locale, opciones);
    formatos.set(clave, f);
  }
  return f;
}
