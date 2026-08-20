import { View } from 'react-native';
import { RegisterForm } from '@stay/auth';
import { authStyles } from '@stay/styles';

const googleIcon = require('../../assets/images/google.png');

export default function RegisterScreen() {
  return (
    <View style={authStyles.container}>
      <RegisterForm
        googleIcon={googleIcon}
        onSubmit={() => console.log('register')}
        onLoginPress={() => console.log('go login')}
      />
    </View>
  );
}
