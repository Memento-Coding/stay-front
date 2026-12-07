import { FlatList } from 'react-native';
import { memo, useCallback } from 'react';
import { SectionHeader, SectionState, Skeleton } from '@stay/ui';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';
import { View, StyleSheet } from 'react-native';
import { RotateCcw } from 'lucide-react-native';
import CategoryChip from '../../../../components/CategoryChip';
import type { useCategoriasOrdenadas } from '../../../../utils/preferencias/hooks';
import { t } from '@stay/i18n';

const MAX_CATEGORIAS = 12;

type CategoriasVM = ReturnType<typeof useCategoriasOrdenadas>;

type CategoriesSectionProps = {
  categorias: CategoriasVM;
  onVerTodo: () => void;
  onSelect: (slug: string) => void;
};

/** Skeleton con la forma de una fila de chips. */
function CategoriesSkeleton() {
  return (
    <View style={skeletonStyles.row}>
      {[0, 1, 2, 3].map((i) => (
        <Skeleton key={i} width={96} height={38} radius={999} />
      ))}
    </View>
  );
}

const skeletonStyles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, marginTop: 12 },
});

function CategoriesSectionBase({ categorias, onVerTodo, onSelect }: CategoriesSectionProps) {
  const homeStyles = useThemedStyles(createHomeStyles);

  const renderItem = useCallback(
    ({ item }: { item: CategoriasVM['items'][number] }) => (
      <CategoryChip label={item.categoria} onPress={() => onSelect(item.slug)} />
    ),
    [onSelect],
  );

  const data = categorias.items.slice(0, MAX_CATEGORIAS);

  return (
    <>
      <SectionHeader
        title={t('home.categorias')}
        actionLabel={t('comun.verTodo')}
        onAction={onVerTodo}
        actionAccessibilityLabel={t('home.verCategorias')}
      />
      <SectionState
        isLoading={categorias.isLoading}
        isError={categorias.isError}
        loadingSkeleton={<CategoriesSkeleton />}
        errorMessage={t('home.errCategorias')}
        onRetry={categorias.refetch}
        retryIcon={RotateCcw}
      >
        <FlatList
          horizontal
          data={data}
          keyExtractor={(c) => c.slug}
          renderItem={renderItem}
          contentContainerStyle={homeStyles.categoriesRow}
          showsHorizontalScrollIndicator={false}
          initialNumToRender={6}
        />
      </SectionState>
    </>
  );
}

export const CategoriesSection = memo(CategoriesSectionBase);
