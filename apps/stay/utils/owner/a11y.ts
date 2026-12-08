import { AccessibilityInfo } from 'react-native';
import { t } from '@stay/i18n';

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
  return [label, obligatorio ? t('a11y.obligatorio') : null, valor, error ? t('a11y.error', { error }) : null]
    .filter(Boolean)
    .join(', ');
}

/** Anuncia por VoiceOver/TalkBack cuántos campos impiden enviar el formulario. */
export function anunciarErrores(mensajes: string[]): void {
  if (mensajes.length === 0) return;
  const cabecera =
    mensajes.length === 1 ? t('a11y.unCampo') : t('a11y.campos', { n: mensajes.length });
  AccessibilityInfo.announceForAccessibility(`${cabecera}. ${mensajes.join(' ')}`);
}

/** Props para ocultar al lector un elemento puramente visual. */
export const decorativo = {
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
} as const;
