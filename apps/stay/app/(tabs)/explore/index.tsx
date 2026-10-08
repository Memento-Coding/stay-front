import { View, FlatList, Image, Pressable, ActivityIndicator } from 'react-native';
import { Text } from '@stay/ui';
import { containerStyles, homeStyles, colors } from '@stay/styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MapPin } from 'lucide-react-native';
import {
  usePropiedadesView,
  type PropiedadCardVM,
} from '../../../hooks/usePropiedadesView';

export default function ExploreScreen() {
  const router = useRouter();
  const { items, isLoading, isError, refetch, isRefetching } =
    usePropiedadesView();

  const renderItem = ({ item }: { item: PropiedadCardVM }) => (
    <Pressable
      style={homeStyles.experienceCard}
      onPress={() => router.push(`/place/${item.id}`)}
    >
      <Image
        source={item.image}
        style={homeStyles.experienceCardImage}
        resizeMode="cover"
      />
      <Text style={homeStyles.experienceCardTitle}>{item.title}</Text>
      <View style={homeStyles.eventCardLocationRow}>
        <MapPin size={12} color={colors.text.tertiary} />
        <Text style={homeStyles.experienceCardSubtitle}>{item.address}</Text>
      </View>
    </Pressable>
  );

  // Estado de carga inicial (sin datos aún).
  if (isLoading) {
    return (
      <SafeAreaView style={containerStyles.base}>
        <View style={[containerStyles.withPadding, { justifyContent: 'center', alignItems: 'center' }]}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  // Estado de error.
  if (isError) {
    return (
      <SafeAreaView style={containerStyles.base}>
        <View style={[containerStyles.withPadding, { justifyContent: 'center', alignItems: 'center' }]}>
          <Text variant="title">Explorar</Text>
          <Text style={{ color: colors.text.tertiary, textAlign: 'center', marginTop: 12 }}>
            No pudimos cargar las propiedades. Desliza hacia abajo para reintentar.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={containerStyles.base}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{ gap: 16 }}
        contentContainerStyle={{ padding: 20, gap: 16 }}
        showsVerticalScrollIndicator={false}
        refreshing={isRefetching}
        onRefresh={refetch}
        ListHeaderComponent={
          <Text variant="title" style={{ marginBottom: 12 }}>
            Explorar
          </Text>
        }
        ListEmptyComponent={
          <View style={{ paddingVertical: 48, alignItems: 'center' }}>
            <Text style={{ color: colors.text.tertiary, textAlign: 'center' }}>
              No hay propiedades disponibles por ahora.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
