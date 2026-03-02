# @stay/styles - Sistema de Diseño

Sistema de estilos modular, escalable y mantenible para el proyecto Stay.

## 📁 Estructura

```
packages/styles/
  ├── index.ts              # Exportaciones centralizadas
  ├── colors.ts             # Paleta de colores
  ├── tokens/               # Design tokens
  │   ├── spacing.ts        # Espaciado (xs, sm, md, lg, xl, xxl, xxxl)
  │   ├── typography.ts     # Tipografía (fontFamily, fontSize, fontWeight)
  │   ├── borderRadius.ts   # Radios de borde
  │   └── shadows.ts        # Sombras
  ├── common/               # Estilos comunes reutilizables
  │   ├── containers.ts     # Estilos de contenedores
  │   ├── text.ts           # Estilos de texto
  │   ├── buttons.ts        # Estilos de botones
  │   └── images.ts         # Estilos de imágenes
  └── features/             # Estilos específicos por feature
      ├── auth.ts           # Autenticación
      ├── onboarding.ts     # Onboarding
      └── core.ts           # Pantalla principal
```

## 🚀 Uso

### Importación Modular

```tsx
// Importar estilos específicos
import { containerStyles, textStyles, buttonStyles } from '@stay/styles';

// Usar en componentes
<View style={containerStyles.base}>
  <Text style={textStyles.title}>Título</Text>
  <Pressable style={buttonStyles.base}>
    <Text style={textStyles.button}>Botón</Text>
  </Pressable>
</View>
```

### Importar Tokens

```tsx
import { spacing, typography, colors, borderRadius } from '@stay/styles/tokens';

// Usar en estilos personalizados
const customStyles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
  },
  title: {
    fontSize: typography.fontSize.xl,
    fontFamily: typography.fontFamily.bold,
  },
});
```

## 📚 Guía de Estilos

### Containers

```tsx
import { containerStyles } from '@stay/styles';

// Container base
<View style={containerStyles.base} />

// Container con padding
<View style={containerStyles.withPadding} />

// Header
<View style={containerStyles.header} />

// PagerView
<PagerView style={containerStyles.pagerView} />
```

### Texto

```tsx
import { textStyles } from '@stay/styles';

// Texto base
<Text style={textStyles.base}>Texto</Text>

// Texto de botón
<Text style={textStyles.button}>Botón</Text>

// Título
<Text style={textStyles.title}>Título</Text>

// Título del header
<Text style={textStyles.titleHeader}>Stay</Text>

// Texto de bienvenida
<Text style={textStyles.welcome}>¡Hola!</Text>
<Text style={textStyles.welcomeSub}>Subtexto</Text>
```

### Botones

```tsx
import { buttonStyles } from '@stay/styles';

// Botón base
<Pressable style={buttonStyles.base} />

// Botón de login
<Pressable style={buttonStyles.login} />

// Botón de Google
<Pressable style={buttonStyles.google} />
```

### Imágenes

```tsx
import { imageStyles } from '@stay/styles';

// Imagen base
<Image style={imageStyles.base} />

// Avatar
<Image style={imageStyles.avatar} />
```

### Features Específicos

```tsx
import { authStyles, onboardingStyles, coreStyles } from '@stay/styles';

// Auth
<Pressable style={authStyles.googleButton} />

// Onboarding
<View style={onboardingStyles.selectedDot} />

// Core
<View style={coreStyles.containerCore}>
  <View style={coreStyles.header}>
    <Text style={coreStyles.titleHeader}>Stay</Text>
  </View>
</View>
```

## 🎨 Design Tokens

### Spacing

```tsx
import { spacing } from '@stay/styles/tokens';

spacing.xs    // 4
spacing.sm    // 8
spacing.md    // 12
spacing.lg    // 16
spacing.xl    // 20
spacing.xxl   // 24
spacing.xxxl  // 32
```

### Typography

```tsx
import { typography } from '@stay/styles/tokens';

// Font Family
typography.fontFamily.bold      // 'Poppins_700Bold'
typography.fontFamily.semiBold  // 'Poppins_600SemiBold'
typography.fontFamily.medium    // 'Poppins_500Medium'
typography.fontFamily.regular   // 'Poppins_400Regular'

// Font Size
typography.fontSize.xs   // 12
typography.fontSize.sm   // 14
typography.fontSize.md   // 16
typography.fontSize.lg   // 18
typography.fontSize.xl   // 24
typography.fontSize.xxl  // 36

// Font Weight
typography.fontWeight.regular  // '400'
typography.fontWeight.medium   // '500'
typography.fontWeight.semiBold // '600'
typography.fontWeight.bold     // '700'
```

### Colors

```tsx
import { colors } from '@stay/styles/tokens';

colors.primary          // '#00A4FD'
colors.secondary        // '#0AD7EA'
colors.tertiary         // '#1CF8B2'
colors.background       // '#03113D'
colors.surface          // '#ffffff'
colors.surfaceOpacity   // '#ffffff99'
colors.error            // '#b00020'
colors.button           // '#03113D'
colors.text.primary     // '#ffffff'
colors.text.secondary   // '#000000'
colors.text.tertiary    // '#7D848D'
```

### Border Radius

```tsx
import { borderRadius } from '@stay/styles/tokens';

borderRadius.none   // 0
borderRadius.sm     // 4
borderRadius.md     // 8
borderRadius.lg     // 12
borderRadius.xl     // 16
borderRadius.xxl    // 24
borderRadius.full   // 999
borderRadius.circle(56)  // 28 (función helper)
```

### Shadows

```tsx
import { shadows } from '@stay/styles/tokens';

shadows.none  // Sin sombra
shadows.sm    // Sombra pequeña
shadows.md    // Sombra media
shadows.lg    // Sombra grande
```

## 🔄 Migración

### De estilos legacy a modular

**Antes:**
```tsx
import styles from '@stay/styles';

<View style={styles.container}>
  <Text style={styles.text}>Texto</Text>
</View>
```

**Después (recomendado):**
```tsx
import { containerStyles, textStyles } from '@stay/styles';

<View style={containerStyles.base}>
  <Text style={textStyles.base}>Texto</Text>
</View>
```

## ✨ Beneficios

1. **Modular**: Importa solo lo que necesitas (tree-shaking)
2. **Escalable**: Fácil agregar nuevos estilos sin tocar código existente
3. **Type-safe**: TypeScript para autocompletado y validación
4. **Consistente**: Design tokens garantizan coherencia visual
5. **Mantenible**: Separación clara de responsabilidades

## 📝 Convenciones

- **Tokens**: Valores de diseño base (spacing, colors, typography)
- **Common**: Estilos reutilizables en toda la app
- **Features**: Estilos específicos de una feature (auth, onboarding, core)
- Usar nombres descriptivos en inglés
- Agrupar estilos relacionados
- Preferir composición sobre estilos inline

## 🚀 Próximos Pasos

1. Crear más tokens según necesidad (animations, zIndex, etc.)
2. Agregar más features según crezca la app
3. Implementar temas (light/dark mode) usando los tokens

---

**Mantenido por**: Equipo Stay
**Última actualización**: 2026
