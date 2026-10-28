// Lógica pura de la búsqueda local (sin React), para poder probarla aislada.

const ACENTOS: Record<string, string> = {
  á: 'a', à: 'a', ä: 'a', â: 'a', é: 'e', è: 'e', ë: 'e', ê: 'e',
  í: 'i', ì: 'i', ï: 'i', î: 'i', ó: 'o', ò: 'o', ö: 'o', ô: 'o',
  ú: 'u', ù: 'u', ü: 'u', û: 'u', ñ: 'n', ç: 'c',
};

/**
 * Minúsculas, sin tildes ni signos y con espacios colapsados: «Café  Tuluá»
 * y «cafe tulua» comparan igual. No usa `String.normalize` para no depender
 * del soporte Unicode del motor JS.
 */
export function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .replace(/[áàäâéèëêíìïîóòöôúùüûñç]/g, (ch) => ACENTOS[ch] ?? ch)
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Términos de una categoría: su nombre más sus `terminos_busqueda`. */
export function terminosDeCategoria(c: { categoria: string; terminos_busqueda?: string }): string[] {
  return [c.categoria, ...(c.terminos_busqueda ?? '').split(',')]
    .map(normalizarTexto)
    .filter((t) => t.length >= 3);
}

export interface Indexado<R> {
  resultado: R;
  tipo: 'lugar' | 'evento';
  /** Título ya normalizado. */
  titulo: string;
  /** Resto de campos buscables ya normalizados. */
  resto: string;
}

/**
 * Puntúa un elemento contra la consulta. Todas las palabras deben aparecer,
 * en cualquier orden y como parte de una palabra («hot» encuentra «Hotel»).
 * Devuelve `null` si no coincide.
 */
function puntuar(x: Indexado<unknown>, palabras: string[], frase: string): number | null {
  let puntos = 0;
  for (const p of palabras) {
    if (x.titulo.includes(p)) puntos += x.titulo.startsWith(p) || x.titulo.includes(` ${p}`) ? 12 : 8;
    else if (x.resto.includes(p)) puntos += 2;
    else return null;
  }
  if (x.titulo.startsWith(frase)) puntos += 100;
  else if (x.titulo.includes(frase)) puntos += 40;
  return puntos;
}

/**
 * Filtra y ordena el índice. Sin consulta ni categoría devuelve todo en su
 * orden original; con categoría exige que aparezca alguno de sus términos.
 */
export function buscarEnIndice<R>(
  indice: Indexado<R>[],
  consulta: string,
  tipo: 'todo' | 'lugar' | 'evento',
  terminos: string[],
): R[] {
  const frase = normalizarTexto(consulta);
  const palabras = frase ? frase.split(' ') : [];
  const candidatos = tipo === 'todo' ? indice : indice.filter((x) => x.tipo === tipo);

  if (palabras.length === 0 && terminos.length === 0) return candidatos.map((x) => x.resultado);

  const puntuados: { r: R; p: number }[] = [];
  for (const x of candidatos) {
    if (terminos.length > 0) {
      const texto = `${x.titulo} ${x.resto}`;
      if (!terminos.some((t) => texto.includes(t))) continue;
    }
    const p = palabras.length > 0 ? puntuar(x, palabras, frase) : 0;
    if (p !== null) puntuados.push({ r: x.resultado, p });
  }
  // `sort` es estable: a igual puntuación se conserva el orden original.
  return puntuados.sort((a, b) => b.p - a.p).map((x) => x.r);
}
