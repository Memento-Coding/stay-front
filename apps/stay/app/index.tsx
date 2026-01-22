import { View } from 'react-native';
import LoginScreen from './auth/login';
import RegisterScreen from './auth/register';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <RegisterScreen />
    </View>
  );
}
