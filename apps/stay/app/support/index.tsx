import { View, ScrollView, Pressable } from 'react-native';
import { Text, InputSearch, SegmentedTabs } from '@stay/ui';
import { createSupportStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Filter, Plus } from 'lucide-react-native';
import TicketRow from '../../components/TicketRow';
import {
  SUPPORT_SEGMENTS,
  getTicketsBySegment,
  SupportSegment,
} from '../../utils/support/mockData';

export default function SupportScreen() {
  const [activeSegment, setActiveSegment] = useState<SupportSegment>('users');
  const [searchQuery, setSearchQuery] = useState('');
  const tickets = getTicketsBySegment(activeSegment);
  const supportStyles = useThemedStyles(createSupportStyles);
  const { palette } = useTheme();

  return (
    <SafeAreaView style={supportStyles.container}>
      {/* Header */}
      <View style={supportStyles.header}>
        <Text style={supportStyles.headerTitle}>Buzón de Soporte</Text>
        <View style={supportStyles.headerRight}>
          <Pressable>
            <Filter size={22} color={palette.colors.text.primary} />
          </Pressable>
        </View>
      </View>

      {/* Search */}
      <View style={supportStyles.searchContainer}>
        <InputSearch
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Buscar usuarios o propietarios"
        />
      </View>

      {/* Segmented Control */}
      <SegmentedTabs
        tabs={SUPPORT_SEGMENTS}
        activeTab={activeSegment}
        onTabPress={(key) => setActiveSegment(key as SupportSegment)}
        variant="filled"
        containerStyle={supportStyles.segmentedContainer}
      />

      {/* Ticket List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={supportStyles.ticketList}
      >
        {tickets.length === 0 ? (
          <Text style={supportStyles.ticketTitle}>
            No hay tickets en esta categoría
          </Text>
        ) : (
          tickets.map((ticket) => (
            <TicketRow
              key={ticket.id}
              name={ticket.name}
              avatar={ticket.avatar}
              severity={ticket.severity}
              title={ticket.title}
              excerpt={ticket.excerpt}
              time={ticket.time}
            />
          ))
        )}
      </ScrollView>

      {/* FAB */}
      <Pressable style={supportStyles.fab}>
        <Plus size={24} color={palette.colors.text.primary} />
      </Pressable>
    </SafeAreaView>
  );
}
