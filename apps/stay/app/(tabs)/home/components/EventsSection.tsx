import { FlatList, View, StyleSheet } from 'react-native';
import { memo, useCallback } from 'react';
import { SectionHeader, SectionState, Skeleton } from '@stay/ui';
import { spacing, borderRadius } from '@stay/styles';
import { Calendar, PartyPopper } from 'lucide-react-native';
import TarjetaInmersiva from '../../../../components/TarjetaInmersiva';
import type { useEventosView } from '../../../../hooks/useEventosView';
import { t } from '@stay/i18n';

const MAX_EVENTOS = 10;

type EventosVM = ReturnType<typeof useEventosView>;

type EventsSectionProps = {
  eventos: EventosVM;
  onVerTodos: () => void;
  onEmptyAction: () => void;
  onSelect: (id: string) => void;
};

/** Skeleton con la forma del carrusel de tarjetas altas. */
function EventsSkeleton() {
  return (
    <View style={skeletonStyles.row}>
      {[0, 1].map((i) => (
        <Skeleton key={i} width={220} height={300} radius={borderRadius.xl} />
      ))}
    </View>
  );
}

function EventsSectionBase({ eventos, onVerTodos, onEmptyAction, onSelect }: EventsSectionProps) {
  const renderItem = useCallback(
    ({ item }: { item: EventosVM['items'][number] }) => (
      <TarjetaInmersiva
        titulo={item.title}
        subtitulo={item.subtitle}
        badge={item.badge}
        rating={item.rating}
        reviews={item.reviews}
        foto={item.foto}
        icono={PartyPopper}
        recyclingKey={item.id}
        onPress={() => onSelect(item.id)}
        accessibilityHint={t('comun.hintEvento')}
      />
    ),
    [onSelect],
  );

  const data = eventos.items.slice(0, MAX_EVENTOS);

  return (
    <>
      <SectionHeader
        title={t('home.eventos')}
        actionLabel={t('comun.verTodos')}
        actionIcon={Calendar}
        onAction={onVerTodos}
        actionAccessibilityLabel={t('home.verEventos')}
      />
      <SectionState
        isLoading={eventos.isLoading}
        isError={eventos.isError}
        isEmpty={!eventos.isLoading && !eventos.isError && data.length === 0}
        loadingSkeleton={<EventsSkeleton />}
        errorMessage={t('home.errEventos')}
        onRetry={eventos.refetch}
        emptyMessage={t('home.sinEventos')}
        emptyActionLabel={t('home.explorarEventos')}
        onEmptyAction={onEmptyAction}
      >
        <FlatList
          horizontal
          data={data}
          keyExtractor={(e) => e.id}
          renderItem={renderItem}
          contentContainerStyle={styles.carousel}
          showsHorizontalScrollIndicator={false}
          initialNumToRender={3}
        />
      </SectionState>
    </>
  );
}

const styles = StyleSheet.create({
  carousel: {
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
});

const skeletonStyles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
});

export const EventsSection = memo(EventsSectionBase);
