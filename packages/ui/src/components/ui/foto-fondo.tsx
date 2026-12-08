import { useState } from 'react';
import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import type { ComponentType } from 'react';
import type { LucideProps } from 'lucide-react-native';
import { useTheme } from '@stay/theme';

export interface FotoFondoProps {
  /** URL de la imagen. Si falta o falla, se usa el respaldo diseñado. */
  uri?: string | null;
  /** Icono del estado sin-foto (p. ej. Building2, PartyPopper). */
  icono?: ComponentType<LucideProps>;
  /** Degradado de legibilidad sobre la foto (de transparente abajo a oscuro). Por defecto true. */
  scrim?: boolean;
  /** Intensidad del scrim: 'full' (cubre todo) o 'bottom' (solo la parte baja). */
  scrimVariant?: 'full' | 'bottom';
  /** Contenido superpuesto (títulos, badges...). */
  children?: React.ReactNode;
  /** Clave de reciclado para listas virtualizadas. */
  recyclingKey?: string;
  style?: StyleProp<ViewStyle>;
  borderRadius?: number;
  accessibilityLabel?: string;
}

/**
 * Superficie fotográfica resiliente: es la base del lenguaje "Editorial
 * Inmersivo". Muestra una imagen a sangre con un degradado de legibilidad y
 * contenido superpuesto.
 *
 * Clave del rediseño: FUNCIONA SIN FOTO. Cuando no hay `uri` (o la carga
 * falla), en lugar de un hueco gris pinta un degradado de marca (primary →
 * secondary) con un icono tenue, de modo que la tarjeta se ve intencional.
 * Cuando más adelante se pueblen las fotos reales, se verá aún mejor sin tocar
 * nada.
 */
export function FotoFondo({
  uri,
  icono: Icono,
  scrim = true,
  scrimVariant = 'bottom',
  children,
  recyclingKey,
  style,
  borderRadius = 0,
  accessibilityLabel,
}: FotoFondoProps) {
  const { palette } = useTheme();
  const c = palette.colors;
  const [falló, setFalló] = useState(false);
  const hayFoto = Boolean(uri) && !falló;

  return (
    <View
      style={[styles.base, { borderRadius }, style]}
      accessible={Boolean(accessibilityLabel)}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
    >
      {hayFoto ? (
        <Image
          source={{ uri: uri as string }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={250}
          cachePolicy="memory-disk"
          recyclingKey={recyclingKey}
          onError={() => setFalló(true)}
        />
      ) : (
        // Estado "sin foto" diseñado: degradado de marca + icono tenue.
        <LinearGradient
          colors={[c.primary, c.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        >
          {Icono ? (
            <View style={styles.iconoWrap}>
              <Icono size={56} color={c.surface} strokeWidth={1.4} />
            </View>
          ) : null}
        </LinearGradient>
      )}

      {/* Scrim de legibilidad para el texto superpuesto. */}
      {scrim ? (
        <LinearGradient
          colors={
            scrimVariant === 'full'
              ? ['rgba(0,0,0,0.15)', 'rgba(0,0,0,0.55)']
              : ['transparent', 'rgba(0,0,0,0.05)', 'rgba(0,0,0,0.7)']
          }
          style={StyleSheet.absoluteFill}
        />
      ) : null}

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  iconoWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.35,
  },
});
