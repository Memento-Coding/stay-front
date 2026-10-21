import { View } from 'react-native';
import { Text } from '@stay/ui';
import { createTripsStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPinned } from 'lucide-react-native';
import { UserAvatar } from '../../../components/UserAvatar';

export default function TripsScreen() {
  const tripsStyles = useThemedStyles(createTripsStyles);
  const { palette } = useTheme();
  const c = palette.colors;

  return (
    <SafeAreaView style={tripsStyles.container}>
      {/* Header */}
      <View style={tripsStyles.header}>
        <View style={tripsStyles.headerLeft}>
          <Text style={tripsStyles.headerTitle}>Planea un viaje</Text>
        </View>
        <UserAvatar
          size={36}
          backgroundColor={c.primary}
          foregroundColor={c.background}
        />
      </View>

      {/* Estado base: pantalla limpia, sin vacío abrupto */}
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 40,
          gap: 16,
        }}
      >
        <View
          style={{
            width: 88,
            height: 88,
            borderRadius: 44,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: c.surfaceOpacity,
          }}
        >
          <MapPinned size={40} color={c.primary} />
        </View>
        <Text
          style={{
            color: c.text.primary,
            fontSize: 20,
            fontWeight: '700',
            textAlign: 'center',
          }}
        >
          Planea tu próximo viaje
        </Text>
        <Text
          style={{
            color: c.text.tertiary,
            fontSize: 14,
            textAlign: 'center',
            lineHeight: 20,
          }}
        >
          Aquí organizarás tus escapadas y descubrirás lugares para tu próxima aventura.
        </Text>
      </View>
    </SafeAreaView>
  );
}
