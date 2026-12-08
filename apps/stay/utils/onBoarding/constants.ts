import image1 from '../../assets/onboarding/image1.webp';
import image2 from '../../assets/onboarding/image2.webp';
import image3 from '../../assets/onboarding/image3.webp';

// title, body y buttonText son claves de traducción (@stay/i18n).
export const ONBOARDING_SLIDES = [
  {
    id: 1,
    image: image1,
    title: 'onboarding.titulo1',
    body: 'onboarding.cuerpo1',
    buttonText: 'onboarding.siguiente',
  },
  {
    id: 2,
    image: image2,
    title: 'onboarding.titulo2',
    body: 'onboarding.cuerpo2',
    buttonText: 'onboarding.siguiente',
  },
  {
    id: 3,
    image: image3,
    title: 'onboarding.titulo3',
    body: 'onboarding.cuerpo3',
    buttonText: 'onboarding.comenzar',
  },
] as const;

export const TOTAL_SLIDES = ONBOARDING_SLIDES.length;
