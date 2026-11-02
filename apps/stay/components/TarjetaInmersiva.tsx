import { Pressable, View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { memo } from 'react';
import { Text, FotoFondo } from '@stay/ui';
import { useTheme } from '@stay/theme';
import { spacing, borderRadius, typography } from '@stay/styles';
import { Star } from 'lucide-react-native';
import type { ComponentType } from 'react';
import type { LucideProps } from 'lucide-react-native';

export type TarjetaInmersivaProps = {
  titulo: string;
  subtitulo?: string;
  /** Texto del badge flotante (p. ej. fecha "01 OCT"). */
  badge?: string;
  rating?: number;
  reviews?: number;
  foto?: string | null;
  /** Icono del estado sin-foto. */
  icono?: ComponentType<LucideProps>;
  /** Id para reciclado en listas. */
  recyclingKey?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  accessibilityHint?: string;
};

/**
 * Tarjeta vertical inmersiva: foto de fondo a sangre con el texto superpuesto
 * sobre el degradado. Es el formato de carrusel del lenguaje "Editorial
 * Inmersivo" (eventos y destacados en Home). Resiliente sin foto vía FotoFondo.
 */
function TarjetaInmersivaBase({
  titulo,
  subtitulo,
  badge,
  rating = 0,
  reviews = 0,
  foto,
  icono,
  recyclingKey,
  onPress,
  style,
  accessibilityLabel,
  accessibilityHint,
}: TarjetaInmersivaProps) {
  const { palette } = useTheme();
  const c = palette.colors;

  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, style]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? titulo}
      accessibilityHint={accessibilityHint}
    >
      <FotoFondo
        uri={foto}
        icono={icono}
        recyclingKey={recyclingKey}
        borderRadius={borderRadius.xl}
        style={StyleSheet.absoluteFill}
      />

      {/* Badge flotante (fecha, etiqueta) */}
      {badge ? (
        <View style={[styles.badge, { backgroundColor: c.surface }]}>
          <Text style={[styles.badgeText, { color: c.text.primary }]}>{badge}</Text>
        </View>
      ) : null}

      {/* Contenido inferior sobre el scrim */}
      <View style={styles.body}>
        {reviews > 0 ? (
          <View style={styles.ratingRow}>
            <Star size={12} color={c.tertiary} fill={c.tertiary} />
            <Text style={styles.ratingText}>
              {rating.toFixed(1)} ({reviews})
            </Text>
          </View>
        ) : null}
        <Text style={styles.titulo} numberOfLines={2}>
          {titulo}
        </Text>
        {subtitulo ? (
          <Text style={styles.subtitulo} numberOfLines={1}>
            {subtitulo}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 220,
    height: 300,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  badge: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 0.4,
  },
  body: {
    padding: spacing.lg,
    gap: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semiBold,
    fontVariant: ['tabular-nums'],
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
  subtitulo: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: typography.fontSize.sm,
  },
});

export default memo(TarjetaInmersivaBase);
