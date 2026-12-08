import { View, StyleSheet } from 'react-native';
import { memo } from 'react';
import { SectionHeader, SectionState, Skeleton } from '@stay/ui';
import { spacing, borderRadius } from '@stay/styles';
import { Building2 } from 'lucide-react-native';
import FilaEditorial from '../../../../components/FilaEditorial';
import type { usePropiedadesView } from '../../../../hooks/usePropiedadesView';
import { t } from '@stay/i18n';

const MAX_LUGARES = 5;

type PropiedadesVM = ReturnType<typeof usePropiedadesView>;

type PlacesSectionProps = {
  propiedades: PropiedadesVM;
  onVerTodas: () => void;
  onEmptyAction: () => void;
  onSelect: (id: string) => void;
};

/** Skeleton con la forma de la lista editorial. */
function PlacesSkeleton() {
  return (
    <View style={skeletonStyles.list}>
      {[0, 1, 2].map((i) => (
        <View key={i} style={skeletonStyles.row}>
          <Skeleton width={92} height={92} radius={borderRadius.lg} />
          <View style={skeletonStyles.body}>
            <Skeleton height={16} width="75%" />
            <Skeleton height={12} width="50%" />
            <Skeleton height={12} width="40%" />
          </View>
        </View>
      ))}
    </View>
  );
}

/**
 * Alojamientos destacados como lista editorial (foto-izquierda / texto-derecha),
 * una sola columna legible en vez del grid 2x2. Resiliente sin foto.
 */
function PlacesSectionBase({ propiedades, onVerTodas, onEmptyAction, onSelect }: PlacesSectionProps) {
  const data = propiedades.items.slice(0, MAX_LUGARES);

  return (
    <>
      <SectionHeader
        title={t('home.lugares')}
        actionLabel={t('comun.verTodas')}
        onAction={onVerTodas}
        actionAccessibilityLabel={t('home.verLugares')}
      />
      <SectionState
        isLoading={propiedades.isLoading}
        isError={propiedades.isError}
        isEmpty={!propiedades.isLoading && !propiedades.isError && data.length === 0}
        loadingSkeleton={<PlacesSkeleton />}
        errorMessage={t('home.errLugares')}
        onRetry={propiedades.refetch}
        emptyMessage={t('home.sinLugares')}
        emptyActionLabel={t('home.explorarLugares')}
        onEmptyAction={onEmptyAction}
      >
        <View style={styles.list}>
          {data.map((p) => (
            <FilaEditorial
              key={p.id}
              titulo={p.title}
              subtitulo={p.address}
              foto={p.foto}
              rating={p.rating}
              reviews={p.reviews}
              icono={Building2}
              recyclingKey={p.id}
              onPress={() => onSelect(p.id)}
              accessibilityHint={t('comun.hintLugar')}
            />
          ))}
        </View>
      </SectionState>
    </>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
});

const skeletonStyles = StyleSheet.create({
  list: { gap: spacing.md },
  row: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  body: { flex: 1, gap: spacing.sm },
});

export const PlacesSection = memo(PlacesSectionBase);
