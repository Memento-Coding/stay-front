import { useI18nStore, type ModoIdioma } from '@stay/i18n';

/**
 * Cambiar de idioma vuelve a montar la navegación (ver app/_layout.tsx), así
 * que todas las pantallas se pintan de nuevo con el idioma elegido. La ruta
 * desde la que se cambió se recuerda para volver a ella tras el splash.
 */
let rutaRetorno: string | null = null;

export function cambiarIdioma(modo: ModoIdioma, rutaActual: string): void {
  if (useI18nStore.getState().modo === modo) return;
  rutaRetorno = rutaActual;
  useI18nStore.getState().setModo(modo);
}

export function tomarRutaRetorno(): string | null {
  const ruta = rutaRetorno;
  rutaRetorno = null;
  return ruta;
}
