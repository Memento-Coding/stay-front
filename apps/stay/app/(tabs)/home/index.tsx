import { View, ScrollView, FlatList, Pressable, ActivityIndicator, TextInput, StyleSheet } from 'react-native';
import { Text } from '@stay/ui';
import { createHomeStyles, colors, spacing, borderRadius, typography } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Calendar, Search, RotateCcw } from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import { UserAvatar } from '../../../components/UserAvatar';
import CategoryChip from '../../../components/CategoryChip';
import EventCard from '../../../components/EventCard';
import ExperienceCard from '../../../components/ExperienceCard';
import { usePropiedadesView } from '../../../hooks/usePropiedadesView';
import { useEventosView } from '../../../hooks/useEventosView';
import { useCategoriasOrdenadas } from '../../../utils/preferencias/hooks';

// En el home solo se muestra un adelanto; el resto se alcanza en Explorar.
const MAX_CATEGORIAS = 12;
const MAX_EVENTOS = 10;
const MAX_LUGARES = 4;

export default function HomeScreen() {
  const router = useRouter();
  const usuario = useAuthStore((s) => s.usuario);
  const [consulta, setConsulta] = useState('');
  const propiedades = usePropiedadesView();
  const eventos = useEventosView();
  const categorias = useCategoriasOrdenadas(usuario?.id_usuario);
  const homeStyles = useThemedStyles(createHomeStyles);
  const { palette } = useTheme();

  const explorar = (params: Record<string, string>) =>
    router.push({ pathname: '/(tabs)/explore', params });
  const buscar = () => {
    const q = consulta.trim();
    if (q) explorar({ q });
  };
  const nombre = usuario?.nombre?.split(' ')[0];

  return (
    <SafeAreaView style={homeStyles.container}>
      <ScrollView
        style={homeStyles.container}
        contentContainerStyle={homeStyles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={homeStyles.header}>
          <Text style={homeStyles.headerLogo} accessibilityRole="header">
            STAY
          </Text>
          <Pressable
            onPress={() => router.push('/(tabs)/profile')}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel="Mi perfil"
          >
            <UserAvatar
              size={44}
              backgroundColor={palette.colors.primary}
              foregroundColor={palette.colors.background}
            />
          </Pressable>
        </View>

        {/* Buscador: lleva a Explorar con la consulta */}
        <View style={styles.searchBar}>
          <Search size={18} color={palette.colors.text.tertiary} />
          <TextInput
            style={[styles.searchInput, { color: palette.colors.text.primary }]}
            value={consulta}
            onChangeText={setConsulta}
            onSubmitEditing={buscar}
            placeholder="Buscar lugares o eventos..."
            placeholderTextColor={palette.colors.text.tertiary}
            returnKeyType="search"
            autoCorrect={false}
            accessibilityLabel="Buscar lugares o eventos"
            accessibilityHint="Escribe y pulsa buscar para ver los resultados en Explorar."
          />
        </View>

        <Text style={homeStyles.greeting}>
          {nombre ? `Hola, ${nombre}. ` : 'Hola. '}¿A dónde te gustaría ir hoy?
        </Text>

        {/* Categorías */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle} accessibilityRole="header">
            Categorías
          </Text>
          <Pressable
            onPress={() => explorar({})}
            hitSlop={10}
            accessibilityRole="link"
            accessibilityLabel="Ver todas las categorías"
          >
            <Text style={homeStyles.sectionLink}>Ver todo</Text>
          </Pressable>
        </View>
        {categorias.isLoading ? (
          <ActivityIndicator color={palette.colors.primary} accessibilityLabel="Cargando categorías" />
        ) : categorias.isError ? (
          <Pressable style={styles.retry} onPress={() => categorias.refetch()} accessibilityRole="button">
            <RotateCcw size={14} color={palette.colors.primary} />
            <Text style={homeStyles.sectionLink}>No pudimos cargar las categorías. Reintentar</Text>
          </Pressable>
        ) : (
          <FlatList
            horizontal
            data={categorias.items.slice(0, MAX_CATEGORIAS)}
            keyExtractor={(c) => c.slug}
            renderItem={({ item }) => (
              <CategoryChip label={item.categoria} onPress={() => explorar({ categoria: item.slug })} />
            )}
            contentContainerStyle={homeStyles.categoriesRow}
            showsHorizontalScrollIndicator={false}
            initialNumToRender={6}
          />
        )}

        {/* Eventos */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle} accessibilityRole="header">
            Eventos Próximos
          </Text>
          <Pressable
            style={homeStyles.sectionLinkRow}
            onPress={() => explorar({ tipo: 'evento' })}
            hitSlop={10}
            accessibilityRole="link"
            accessibilityLabel="Ver todos los eventos"
          >
            <Calendar size={14} color={palette.colors.primary} />
            <Text style={homeStyles.sectionLink}>Ver todos</Text>
          </Pressable>
        </View>
        {eventos.isLoading ? (
          <ActivityIndicator color={palette.colors.primary} accessibilityLabel="Cargando eventos" />
        ) : eventos.items.length === 0 ? (
          <Text style={homeStyles.eventCardLocation}>
            {eventos.isError ? 'No pudimos cargar los eventos.' : 'No hay eventos próximos.'}
          </Text>
        ) : (
          <FlatList
            horizontal
            data={eventos.items.slice(0, MAX_EVENTOS)}
            keyExtractor={(e) => e.id}
            renderItem={({ item }) => (
              <EventCard
                id={item.id}
                title={item.title}
                subtitle={item.subtitle}
                badge={item.badge}
                rating={item.rating}
                reviews={item.reviews}
              />
            )}
            contentContainerStyle={homeStyles.eventsRow}
            showsHorizontalScrollIndicator={false}
            initialNumToRender={3}
          />
        )}

        {/* Lugares */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle} accessibilityRole="header">
            Alojamientos Destacados
          </Text>
          <Pressable
            onPress={() => explorar({ tipo: 'lugar' })}
            hitSlop={10}
            accessibilityRole="link"
            accessibilityLabel="Ver todos los lugares"
          >
            <Text style={homeStyles.sectionLink}>Ver todas</Text>
          </Pressable>
        </View>
        {propiedades.isLoading ? (
          <ActivityIndicator color={palette.colors.primary} accessibilityLabel="Cargando lugares" />
        ) : propiedades.items.length === 0 ? (
          <Text style={homeStyles.experienceCardSubtitle}>
            {propiedades.isError ? 'No pudimos cargar los alojamientos.' : 'No hay alojamientos disponibles.'}
          </Text>
        ) : (
          <View style={styles.grid}>
            {propiedades.items.slice(0, MAX_LUGARES).map((p) => (
              <ExperienceCard
                key={p.id}
                id={p.id}
                title={p.title}
                subtitle={p.address}
                foto={p.foto}
                rating={p.rating}
                reviews={p.reviews}
                style={styles.gridItem}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#ffffff10',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    minHeight: 48,
  },
  searchInput: {
    flex: 1,
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    paddingVertical: spacing.sm,
  },
  retry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 44,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  gridItem: {
    flexBasis: '47%',
    flexGrow: 1,
  },
});
