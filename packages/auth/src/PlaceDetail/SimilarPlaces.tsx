import { View, ScrollView } from 'react-native';
import { Text } from '@stay/ui';

export function SimilarPlaces() {
  return (
    <View style={{ gap: 12 }}>
      <Text variant="heading" style={{ fontSize: 18, fontWeight: '600' }}>
        Lugares Similares
      </Text>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={{ flexDirection: 'row', gap: 16 }}
      >
        <PlaceCard name="Bistro del Mar" rating="4.5" distance="0.8 km" />
        <PlaceCard name="Taberna L'Antiga" rating="4.7" distance="1.5 km" />
        <PlaceCard name="Aurélia" rating="4.9" distance="1.6 km" />
      </ScrollView>
    </View>
  );
}

function PlaceCard({ name, rating, distance }: any) {
  return (
    <View style={{ width: 160, gap: 4 }}>
      <View style={{ 
        height: 100, 
        backgroundColor: '#eee', 
        borderRadius: 12,
        marginBottom: 8 
      }} />

      <Text variant="body" style={{ fontWeight: '500' }}>{name}</Text>
      <Text variant="caption" style={{ color: '#666' }}>
        ⭐ {rating} · {distance}
      </Text>
    </View>
  );
}