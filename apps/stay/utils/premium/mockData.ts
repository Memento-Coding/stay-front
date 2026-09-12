// ===== TYPES =====

export interface PremiumFeature {
  id: string;
  icon: string; // nombre del icono de lucide-react-native
  title: string;
  description: string;
}

export interface PricingBenefit {
  id: string;
  text: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  amount: string;
  period: string;
  badge?: string;
  benefits: PricingBenefit[];
  isPopular: boolean;
}

// ===== MOCK DATA =====

export const PREMIUM_FEATURES: PremiumFeature[] = [
  {
    id: 'feature-1',
    icon: 'BellOff',
    title: 'Sin anuncios',
    description: 'Disfruta de la navegación sin ninguna interrupción',
  },
  {
    id: 'feature-2',
    icon: 'Map',
    title: 'Guías personalizadas',
    description: 'Accede a itinerarios exclusivos creados por expertos para ti',
  },
  {
    id: 'feature-3',
    icon: 'CalendarCheck',
    title: 'Eventos exclusivos',
    description: 'Acceso total a experiencias y ofertas únicas en tu destino',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-annual',
    title: 'Plan Premium Anual',
    amount: '€49.99',
    period: '/ año',
    badge: 'MEJOR VALOR',
    isPopular: true,
    benefits: [
      { id: 'b1', text: 'Acceso ilimitado a todo el contenido' },
      { id: 'b2', text: 'Soporte prioritario 24/7' },
      { id: 'b3', text: 'Cancelación sin costo en cualquier momento' },
    ],
  },
  {
    id: 'plan-monthly',
    title: 'Mensual',
    amount: '€5.99',
    period: '/mes',
    isPopular: false,
    benefits: [],
  },
];

export const LEGAL_TEXT =
  'Al suscribirte, aceptas nuestros Términos y Condiciones y nuestra Política de Privacidad.';
