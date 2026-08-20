import { View } from 'react-native';
import { Text } from '@stay/ui';
import { containerStyles } from '@stay/styles';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TripsScreen() {
  return (
    <SafeAreaView style={containerStyles.base}>
      <View style={containerStyles.withPadding}>
        <Text variant="title">Mis Viajes</Text>
      </View>
    </SafeAreaView>
  );
}
