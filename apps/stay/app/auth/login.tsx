import { View } from 'react-native';
import { LoginForm } from '@stay/auth';
import { useRouter } from 'expo-router';
import { containerStyles } from '@stay/styles';
const googleIcon = require('../../assets/images/google.png');
export default function LoginScreen() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
        backgroundColor: containerStyles.base.backgroundColor,
      }}
    >
      <LoginForm
        googleIcon={googleIcon}
        onSubmit={() => {
          console.log('login');
        }}
        onRegisterPress={() => {
            
        }}
      />
    </View>
  );
}
