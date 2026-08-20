import { View, ScrollView, Image } from 'react-native';
import { Text, Button } from '@stay/ui';
import { tripsStyles } from '@stay/styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Menu, Plus } from 'lucide-react-native';
import { colors } from '@stay/styles';
import { SegmentedTabs } from '@stay/ui';
import TripCard from '../../../components/TripCard';
import {
  TRIP_TABS,
  getTripsByTab,
  TripTab,
} from '../../../utils/trips/mockData';

export default function TripsScreen() {
  const [activeTab, setActiveTab] = useState<TripTab>('upcoming');
  const sections = getTripsByTab(activeTab);

  return (
    <SafeAreaView style={tripsStyles.container}>
      {/* Header */}
      <View style={tripsStyles.header}>
        <View style={tripsStyles.headerLeft}>
          <Menu size={24} color={colors.text.primary} />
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

      {/* FAB - Crear nuevo viaje */}
      <View style={tripsStyles.fabContainer}>
        <Button onPress={() => {}} icon={Plus} variant="success">
          CREAR NUEVO VIAJE
        </Button>
      </View>
    </SafeAreaView>
  );
}
