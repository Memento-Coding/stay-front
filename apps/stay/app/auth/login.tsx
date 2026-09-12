import { View } from 'react-native';
import { LoginForm } from '@stay/auth';
import { useRouter } from 'expo-router';
import { authStyles } from '@stay/styles';

const googleIcon = require('../../assets/images/google.png');

export default function LoginScreen() {
  const router = useRouter();

  return (
    <View style={authStyles.container}>
      <LoginForm
        googleIcon={googleIcon}
        onSubmit={() => router.push('/(tabs)/home')}
        onRegisterPress={() => router.push('/auth/register')}
        onForgotPasswordPress={() => router.push('/auth/forgot-password')}
      />
    </View>
  );
}
