import { View, Text } from 'react-native';
import styles from 'styles';
import { LoginScreen } from 'auth';

export default function App() {
  return (
    <View style={styles.container}>
      <LoginScreen />
    </View>
  );
}
