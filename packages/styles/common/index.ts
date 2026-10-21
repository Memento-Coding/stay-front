import { getPalette } from '../colors';
import { createContainerStyles } from './containers';
import { createTextStyles } from './text';
import { createButtonStyles } from './buttons';
import { createImageStyles } from './images';

// ===== Factories =====
export { createContainerStyles, type ContainerStyles } from './containers';
export { createTextStyles, type TextStyles } from './text';
export { createButtonStyles, type ButtonStyles } from './buttons';
export { createImageStyles, type ImageStyles } from './images';

// ===== Compatibilidad temporal (oscuro precompilado) =====
// Se retiran en FEAT-003 cuando ya nada los use.
const darkPalette = getPalette('dark');
export const containerStyles = createContainerStyles(darkPalette);
export const textStyles = createTextStyles(darkPalette);
export const buttonStyles = createButtonStyles(darkPalette);
export const imageStyles = createImageStyles(darkPalette);
