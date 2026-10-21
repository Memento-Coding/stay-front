import { View, ScrollView, Image, ActivityIndicator } from 'react-native';
import { Text, InputSearch } from '@stay/ui';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Menu, Calendar } from 'lucide-react-native';
import CategoryChip from '../../../components/CategoryChip';
import EventCard from '../../../components/EventCard';
import PromoCard from '../../../components/PromoCard';
import ExperienceCard from '../../../components/ExperienceCard';
import { CATEGORIES, PROMOS } from '../../../utils/home/mockData';
import { usePropiedadesView } from '../../../hooks/usePropiedadesView';
import { useEventosView } from '../../../hooks/useEventosView';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const propiedades = usePropiedadesView();
  const eventos = useEventosView();
  const homeStyles = useThemedStyles(createHomeStyles);
  const { palette } = useTheme();

  return (
    <SafeAreaView style={homeStyles.container}>
      <ScrollView
        style={homeStyles.container}
        contentContainerStyle={homeStyles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={homeStyles.header}>
          <View style={homeStyles.headerLeft}>
            <Menu size={24} color={palette.colors.text.primary} />
            <Text style={homeStyles.headerLogo}>STAY</Text>
          </View>
          <Image
            source={{ uri: 'https://i.pravatar.cc/100' }}
            style={homeStyles.headerAvatar}
          />
        </View>

        {/* Search */}
        <InputSearch
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Buscar restaurantes, eventos..."
        />

        {/* Greeting */}
        <Text style={homeStyles.greeting}>
          Hola, ¿a dónde te gustaría ir hoy?
        </Text>

        {/* Categories */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionLink}>CATEGORÍAS</Text>
          <Text style={homeStyles.sectionLink}>Ver todo</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={homeStyles.categoriesRow}
        >
          {CATEGORIES.map((category) => (
            <CategoryChip
              key={category.id}
              label={category.label}
              icon={category.icon}
              isActive={activeCategory === category.id}
              onPress={() => setActiveCategory(category.id)}
            />
          ))}
        </ScrollView>

        {/* Events */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle}>Eventos Próximos</Text>
          <View style={homeStyles.sectionLinkRow}>
            <Calendar size={14} color={palette.colors.primary} />
            <Text style={homeStyles.sectionLink}>Calendario</Text>
          </View>
        </View>

        {eventos.isLoading ? (
          <ActivityIndicator color={palette.colors.primary} />
        ) : eventos.items.length === 0 ? (
          <Text style={homeStyles.eventCardLocation}>
            {eventos.isError
              ? 'No pudimos cargar los eventos.'
              : 'No hay eventos próximos.'}
          </Text>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={homeStyles.eventsRow}
          >
            {eventos.items.map((event) => (
              <EventCard
                key={event.id}
                id={event.id}
                title={event.title}
                location={event.location}
                image={event.image}
                badge={event.badge}
              />
            ))}
          </ScrollView>
        )}

        {/* Promos */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle}>Promociones Exclusivas</Text>
        </View>

        {PROMOS.map((promo) => (
          <PromoCard
            key={promo.id}
            badge={promo.badge}
            discount={promo.discount}
            description={promo.description}
            image={promo.image}
          />
        ))}

        {/* Experiences (Alojamientos) */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle}>Alojamientos Destacados</Text>
          <Text style={homeStyles.sectionLink}>Ver todas</Text>
        </View>

        {propiedades.isLoading ? (
          <ActivityIndicator color={palette.colors.primary} />
        ) : propiedades.items.length === 0 ? (
          <Text style={homeStyles.experienceCardSubtitle}>
            {propiedades.isError
              ? 'No pudimos cargar los alojamientos.'
              : 'No hay alojamientos disponibles.'}
          </Text>
        ) : (
          <View style={homeStyles.experiencesRow}>
            {propiedades.items.slice(0, 2).map((prop) => (
              <ExperienceCard
                key={prop.id}
                id={prop.id}
                title={prop.title}
                subtitle={prop.address}
                image={prop.image}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
