import image1 from '../../assets/onboarding/image1.webp';
import image2 from '../../assets/onboarding/image2.webp';
import image3 from '../../assets/onboarding/image3.webp';

export const ONBOARDING_SLIDES = [
  {
    id: 1,
    image: image1,
    title: 'Explora el\nmundo',
    body: 'Lugares, eventos y planes cerca de ti, en un solo lugar.',
    buttonText: 'Siguiente',
  },
  {
    id: 2,
    image: image2,
    title: 'Visita\nnuevos lugares',
    body: 'Alojamientos y eventos con reseñas reales de otros viajeros.',
    buttonText: 'Siguiente',
  },
  {
    id: 3,
    image: image3,
    title: 'Planifica\ntu viaje',
    body: 'El planificador con IA arma tu itinerario en segundos.',
    buttonText: 'Comenzar',
  },
];

export const TOTAL_SLIDES = ONBOARDING_SLIDES.length;
