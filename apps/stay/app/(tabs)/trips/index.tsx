import { View, ScrollView, Image, Pressable } from 'react-native';
import { Text, Button } from '@stay/ui';
import { createTripsStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Menu, Plus, Sparkles } from 'lucide-react-native';
import { SegmentedTabs } from '@stay/ui';
import TripCard from '../../../components/TripCard';
import {
  TRIP_TABS,
  getTripsByTab,
  TripTab,
} from '../../../utils/trips/mockData';

export default function TripsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TripTab>('upcoming');
  const sections = getTripsByTab(activeTab);
  const tripsStyles = useThemedStyles(createTripsStyles);
  const { palette } = useTheme();

  return (
    <SafeAreaView style={tripsStyles.container}>
      {/* Header */}
      <View style={tripsStyles.header}>
        <View style={tripsStyles.headerLeft}>
          <Menu size={24} color={palette.colors.text.primary} />
          <Text style={tripsStyles.headerTitle}>MIS VIAJES</Text>
        </View>
        <Image
          source={{ uri: 'https://i.pravatar.cc/100' }}
          style={tripsStyles.headerAvatar}
        />
      </View>

      {/* Sub-nav tabs */}
      <SegmentedTabs
        tabs={TRIP_TABS}
        activeTab={activeTab}
        onTabPress={(key) => setActiveTab(key as TripTab)}
        containerStyle={tripsStyles.subNavContainer}
      />

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={tripsStyles.scrollContent}
      >
        {/* Banner: Planificador con IA */}
        <Pressable
          onPress={() => router.push('/agente')}
          style={{
            backgroundColor: palette.colors.tertiary,
            borderRadius: 20,
            padding: 18,
            marginBottom: 24,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: palette.colors.background,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Sparkles size={22} color={palette.colors.tertiary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                color: palette.colors.background,
                fontWeight: '800',
                fontSize: 15,
                marginBottom: 2,
              }}
            >
              Planifica con IA
            </Text>
            <Text style={{ color: palette.colors.background, fontSize: 12, opacity: 0.8 }}>
              Deja que el agente arme tu itinerario ideal
            </Text>
          </View>
        </Pressable>

        {sections.length === 0 ? (
          <View style={tripsStyles.sectionHeader}>
            <Text style={tripsStyles.sectionHeaderText}>
              No hay viajes en esta categoría
            </Text>
          </View>
        ) : (
          sections.map((section) => (
            <View key={section.month}>
              {/* Month header */}
              <View style={tripsStyles.sectionHeader}>
                <Text style={tripsStyles.sectionHeaderText}>{section.month}</Text>
              </View>

              {/* Trip cards */}
              {section.trips.map((trip) => (
                <TripCard
                  key={trip.id}
                  title={trip.title}
                  dateRange={trip.dateRange}
                  savedPlaces={trip.savedPlaces}
                  image={trip.image}
                  companions={trip.companions}
                  onPressDetails={() => {}}
                />
              ))}
            </View>
          ))
        )}
      </ScrollView>

      {/* FAB - Planificar con IA */}
      <View style={tripsStyles.fabContainer}>
        <Button
          onPress={() => router.push('/agente')}
          icon={Sparkles}
          variant="success"
        >
          PLANIFICAR CON IA
        </Button>
      </View>
    </SafeAreaView>
  );
}
