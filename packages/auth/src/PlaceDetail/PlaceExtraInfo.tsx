import { View } from 'react-native';
import { Text } from '@stay/ui';
import { Clock, Phone, Calendar } from 'lucide-react-native';

export function PlaceExtraInfo() {
  return (
    <View style={{ gap: 16 }}>
      <View>
        <Text variant="heading" style={{ fontSize: 18, fontWeight: '600', marginBottom: 12 }}>
          Información
        </Text>
        <View style={{ gap: 12 }}>
          <InfoRow icon={Clock} title="HORARIO" value="Abierto hoy · 13:00 - 23:30" />
          <InfoRow icon={Phone} title="CONTACTO" value="+34 931234567" />
          <InfoRow icon={Calendar} title="EVENTO ESPECIAL" value="Noche de Tapas · 15 Oct" />
        </View>
      </View>
    </View>
  );
}

function InfoRow({ icon: Icon, title, value }: any) {
  return (
    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
      <View style={{ width: 24, alignItems: 'center' }}>
        <Icon size={20} color="#666" />
      </View>
      
      <View style={{ flex: 1 }}>
        <Text variant="caption" style={{ fontWeight: '600', marginBottom: 2 }}>
          {title}
        </Text>
        <Text variant="body" style={{ color: '#666' }}>
          {value}
        </Text>
      </View>
    </View>
  );
}