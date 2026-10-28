import { AccessibilityInfo } from 'react-native';

interface EtiquetaOpciones {
  obligatorio?: boolean;
  error?: string;
  valor?: string;
}

/**
 * Nombre accesible de un campo de formulario. La etiqueta visible es un
 * `Text` aparte que el lector de pantalla no asocia al `TextInput`, y el
 * asterisco de obligatorio se leería como «asterisco».
 */
export function etiquetaCampo(label: string, { obligatorio, error, valor }: EtiquetaOpciones = {}): string {
  return [label, obligatorio ? 'obligatorio' : null, valor, error ? `Error: ${error}` : null]
    .filter(Boolean)
    .join(', ');
}

/** Anuncia por VoiceOver/TalkBack cuántos campos impiden enviar el formulario. */
export function anunciarErrores(mensajes: string[]): void {
  if (mensajes.length === 0) return;
  const cabecera =
    mensajes.length === 1 ? 'Un campo necesita revisión' : `${mensajes.length} campos necesitan revisión`;
  AccessibilityInfo.announceForAccessibility(`${cabecera}. ${mensajes.join(' ')}`);
}

/** Props para ocultar al lector un elemento puramente visual. */
export const decorativo = {
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
} as const;
