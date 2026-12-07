import fotoCocora from '../assets/images/portada/cocora.jpg';
import fotoCartagena from '../assets/images/portada/cartagena.jpg';
import fotoSalento from '../assets/images/portada/salento.jpg';
import fotoRioCauca from '../assets/images/portada/rio-cauca.jpg';
import fotoLasLajas from '../assets/images/portada/las-lajas.jpg';
import fotoBarichara from '../assets/images/portada/barichara.jpg';

/**
 * Fotos de Colombia del carrusel de la portada (Home), de Wikimedia Commons.
 * Su licencia CC BY-SA pide citar al autor: los créditos se muestran en el
 * perfil ("Créditos de las fotos"), no sobre la foto.
 */
export const FOTOS_PORTADA = [
  { foto: fotoCocora, lugar: 'Valle de Cocora, Quindío', autor: 'Bernard Gagnon', licencia: 'CC BY-SA 4.0' },
  { foto: fotoCartagena, lugar: 'Cartagena, Bolívar', autor: 'Igvir Ramirez', licencia: 'CC BY-SA 2.0' },
  { foto: fotoSalento, lugar: 'Salento, Quindío', autor: 'Bernard Gagnon', licencia: 'CC BY-SA 4.0' },
  { foto: fotoRioCauca, lugar: 'Río Cauca', autor: 'Bernard Gagnon', licencia: 'CC BY-SA 4.0' },
  { foto: fotoLasLajas, lugar: 'Las Lajas, Nariño', autor: 'Diego Delso', licencia: 'CC BY-SA 4.0' },
  { foto: fotoBarichara, lugar: 'Barichara, Santander', autor: 'Bernard Gagnon', licencia: 'CC BY-SA 4.0' },
] as const;

/** Texto de créditos: una línea por foto, más la fuente. */
export function creditosFotosPortada(): string {
  return (
    FOTOS_PORTADA.map((f) => `${f.lugar}: ${f.autor} (${f.licencia})`).join('\n') +
    '\n\nWikimedia Commons'
  );
}
