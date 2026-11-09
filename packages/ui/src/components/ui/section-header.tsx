import { View, Pressable, StyleSheet } from 'react-native';
import type { ComponentType } from 'react';
import type { LucideProps } from 'lucide-react-native';
import { Text } from './text';
import { useTheme } from '@stay/theme';
import { spacing, typography } from '@stay/styles';

export interface SectionHeaderProps {
  /** Título de la sección. */
  title: string;
  /** Texto del enlace de acción (p. ej. "Ver todo"). Si se omite, no se muestra. */
  actionLabel?: string;
  /** Icono opcional junto al enlace. */
  actionIcon?: ComponentType<LucideProps>;
  /** Handler del enlace de acción. */
  onAction?: () => void;
  /** Etiqueta de accesibilidad del enlace (por defecto usa `actionLabel`). */
  actionAccessibilityLabel?: string;
}

/**
 * Encabezado de sección reutilizable: título a la izquierda y un enlace de
 * acción opcional ("Ver todo") a la derecha. Deriva los colores de la paleta
 * activa; el acento del enlace usa `colors.primary` (un solo acento por vista).
 */
export function SectionHeader({
  title,
  actionLabel,
  actionIcon: ActionIcon,
  onAction,
  actionAccessibilityLabel,
}: SectionHeaderProps) {
  const { palette } = useTheme();

  return (
    <View style={styles.row}>
      <Text
        accessibilityRole="header"
        style={[styles.title, { color: palette.colors.text.primary }]}
      >
        {title}
      </Text>
      {actionLabel && onAction ? (
        <Pressable
          onPress={onAction}
          hitSlop={10}
          accessibilityRole="link"
          accessibilityLabel={actionAccessibilityLabel ?? actionLabel}
          style={styles.action}
        >
          {ActionIcon ? <ActionIcon size={14} color={palette.colors.primary} /> : null}
          <Text style={[styles.actionText, { color: palette.colors.primary }]}>
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 44,
  },
  actionText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
  },
});
