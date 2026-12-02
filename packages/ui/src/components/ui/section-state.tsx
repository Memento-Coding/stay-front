import { View, Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import type { ReactNode, ComponentType } from 'react';
import type { LucideProps } from 'lucide-react-native';
import { Text } from './text';
import { Skeleton } from './skeleton';
import { useTheme } from '@stay/theme';
import { spacing, typography, borderRadius } from '@stay/styles';
import { t } from '@stay/i18n';

export interface SectionStateProps {
  /** Si true, muestra el estado de carga (skeletons). */
  isLoading?: boolean;
  /** Si true (y no cargando), muestra el estado de error con reintento. */
  isError?: boolean;
  /** Si true (y no cargando ni error), muestra el estado vacío con acción. */
  isEmpty?: boolean;

  /** Contenido real a renderizar cuando no hay estado especial. */
  children?: ReactNode;

  /** Nodo de skeleton a mostrar en carga. Si se omite, usa un skeleton por defecto. */
  loadingSkeleton?: ReactNode;

  /** Mensaje de error. */
  errorMessage?: string;
  /** Handler de reintento (muestra el botón "Reintentar"). */
  onRetry?: () => void;
  /** Icono del botón de reintento. */
  retryIcon?: ComponentType<LucideProps>;

  /** Mensaje del estado vacío. */
  emptyMessage?: string;
  /** Texto de la acción del estado vacío (p. ej. "Explorar"). */
  emptyActionLabel?: string;
  /** Handler de la acción del estado vacío. */
  onEmptyAction?: () => void;

  style?: StyleProp<ViewStyle>;
}

/**
 * Contenedor de estados de una sección de datos: carga, error y vacío.
 *
 * Unifica el patrón repetido en las pantallas (spinner/texto inline) en un
 * único componente consistente:
 *  - Carga: skeletons estructurales (no spinner).
 *  - Error: mensaje + botón "Reintentar" junto a la acción.
 *  - Vacío: mensaje + UNA acción clara (baseline-ui: los estados vacíos
 *    invitan a actuar).
 *
 * Todos los colores derivan de la paleta activa.
 */
export function SectionState({
  isLoading = false,
  isError = false,
  isEmpty = false,
  children,
  loadingSkeleton,
  errorMessage = t('ui.errSeccion'),
  onRetry,
  retryIcon: RetryIcon,
  emptyMessage = t('ui.sinContenido'),
  emptyActionLabel,
  onEmptyAction,
  style,
}: SectionStateProps) {
  const { palette } = useTheme();

  if (isLoading) {
    return (
      <View style={style} accessibilityLabel="Cargando" accessibilityRole="progressbar">
        {loadingSkeleton ?? (
          <View style={styles.defaultSkeletonRow}>
            <Skeleton height={120} radius={borderRadius.lg} />
            <Skeleton height={16} width="70%" />
            <Skeleton height={12} width="45%" />
          </View>
        )}
      </View>
    );
  }

  if (isError) {
    return (
      <View style={[styles.stateBox, style]}>
        <Text style={[styles.message, { color: palette.colors.text.tertiary }]}>
          {errorMessage}
        </Text>
        {onRetry ? (
          <Pressable
            onPress={onRetry}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={t('comun.reintentar')}
            style={[styles.action, { borderColor: palette.colors.primary }]}
          >
            {RetryIcon ? <RetryIcon size={14} color={palette.colors.primary} /> : null}
            <Text style={[styles.actionText, { color: palette.colors.primary }]}>
              {t('comun.reintentar')}
            </Text>
          </Pressable>
        ) : null}
      </View>
    );
  }

  if (isEmpty) {
    return (
      <View style={[styles.stateBox, style]}>
        <Text style={[styles.message, { color: palette.colors.text.tertiary }]}>
          {emptyMessage}
        </Text>
        {emptyActionLabel && onEmptyAction ? (
          <Pressable
            onPress={onEmptyAction}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={emptyActionLabel}
            style={[styles.action, { borderColor: palette.colors.primary }]}
          >
            <Text style={[styles.actionText, { color: palette.colors.primary }]}>
              {emptyActionLabel}
            </Text>
          </Pressable>
        ) : null}
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  defaultSkeletonRow: {
    gap: spacing.sm,
  },
  stateBox: {
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  message: {
    fontSize: typography.fontSize.sm,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 44,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.full,
    borderWidth: 1,
  },
  actionText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
  },
});
