import type { ConfigContext, ExpoConfig } from 'expo/config';

// Variantes de la app. La base vive en app.json; aquí solo se ajusta la
// identidad según APP_VARIANT (lo define cada perfil de eas.json).
//
//   development -> "Stay (Dev)"     com.memento.stay.dev      (dev client)
//   preview     -> "Stay (Preview)" com.memento.stay.preview  (QA interno, APK)
//   production  -> "Stay"           com.memento.stay          (Play Store / App Store)
//
// Sin APP_VARIANT (p. ej. `npx expo run:ios` local) se usa la identidad de
// producción, que es la que ya está registrada en Cognito y en las tiendas.
type Variant = 'development' | 'preview' | 'production';

const VARIANTS: Record<Variant, { name: string; suffix: string }> = {
  development: { name: 'Stay (Dev)', suffix: '.dev' },
  preview: { name: 'Stay (Preview)', suffix: '.preview' },
  production: { name: 'Stay', suffix: '' },
};

function getVariant(): Variant {
  const v = process.env.APP_VARIANT;
  return v === 'development' || v === 'preview' ? v : 'production';
}

export default ({ config }: ConfigContext): ExpoConfig => {
  const variant = getVariant();
  const { name, suffix } = VARIANTS[variant];

  return {
    ...config,
    name,
    slug: config.slug ?? 'stay',
    ios: {
      ...config.ios,
      bundleIdentifier: `com.memento.stay${suffix}`,
    },
    android: {
      ...config.android,
      package: `com.memento.stay${suffix}`,
    },
    extra: {
      ...config.extra,
      appVariant: variant,
    },
  };
};
