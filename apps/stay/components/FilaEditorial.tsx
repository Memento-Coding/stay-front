import { Pressable, View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { memo } from 'react';
import { Text, FotoFondo } from '@stay/ui';
import { useTheme } from '@stay/theme';
import { spacing, borderRadius, typography } from '@stay/styles';
import { Star, ChevronRight } from 'lucide-react-native';
import type { ComponentType } from 'react';
import type { LucideProps } from 'lucide-react-native';

export type FilaEditorialProps = {
  titulo: string;
  subtitulo?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  foto?: string | null;
  icono?: ComponentType<LucideProps>;
  recyclingKey?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  accessibilityHint?: string;
};

/**
 * Fila editorial: foto cuadrada a la izquierda y contenido a la derecha, en una
 * tarjeta ancha de una sola columna. Más legible que el grid 2x2 apretado y da
 * aire editorial a las listas (alojamientos en Home, resultados en Explore).
 * Resiliente sin foto vía FotoFondo.
 */
function FilaEditorialBase({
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
}: FilaEditorialProps) {
  const { palette } = useTheme();
  const c = palette.colors;

  return (
    <Pressable
      onPress={onPress}
      style={[styles.row, { backgroundColor: c.surfaceTint }, style]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? titulo}
      accessibilityHint={accessibilityHint}
    >
      <FotoFondo
        uri={foto}
        icono={icono}
        scrim={false}
        recyclingKey={recyclingKey}
        borderRadius={borderRadius.lg}
        style={styles.foto}
      >
        {badge ? (
          <View style={[styles.badge, { backgroundColor: c.surface }]}>
            <Text style={[styles.badgeText, { color: c.text.primary }]}>{badge}</Text>
          </View>
        ) : null}
      </FotoFondo>

      <View style={styles.body}>
        <Text style={[styles.titulo, { color: c.text.primary }]} numberOfLines={2}>
          {titulo}
        </Text>
        {subtitulo ? (
          <Text style={[styles.subtitulo, { color: c.text.tertiary }]} numberOfLines={1}>
            {subtitulo}
          </Text>
        ) : null}
        {reviews > 0 ? (
          <View style={styles.ratingRow}>
            <Star size={13} color={c.tertiary} fill={c.tertiary} />
            <Text style={[styles.ratingText, { color: c.text.primary }]}>
              {rating.toFixed(1)}
            </Text>
            <Text style={[styles.ratingMeta, { color: c.text.tertiary }]}>· {reviews} reseñas</Text>
          </View>
        ) : null}
      </View>

      <ChevronRight size={20} color={c.text.tertiary} style={styles.chevron} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    borderRadius: borderRadius.xl,
  },
  foto: {
    width: 92,
    height: 92,
    borderRadius: borderRadius.lg,
  },
  badge: {
    position: 'absolute',
    top: spacing.xs,
    left: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
  },
  body: {
    flex: 1,
    gap: 3,
  },
  titulo: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semiBold,
  },
  subtitulo: {
    fontSize: typography.fontSize.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: 2,
  },
  ratingText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    fontVariant: ['tabular-nums'],
  },
  ratingMeta: {
    fontSize: typography.fontSize.xs,
  },
  chevron: {
    marginRight: spacing.xs,
  },
});

export default memo(FilaEditorialBase);
