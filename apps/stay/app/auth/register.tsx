import { View } from 'react-native';
import { RegisterForm } from '@stay/auth';
import { useRouter } from 'expo-router';
import { authStyles } from '@stay/styles';

const googleIcon = require('../../assets/images/google.png');

export default function RegisterScreen() {
  const router = useRouter();

  return (
    <View style={authStyles.container}>
      <RegisterForm
        googleIcon={googleIcon}
        onSubmit={() => router.push('/(tabs)/home')}
        onLoginPress={() => router.push('/auth/login')}
      />
    </View>
  );
}
