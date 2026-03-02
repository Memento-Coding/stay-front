import { View } from 'react-native';
import { RegisterForm } from '@stay/auth';
import { containerStyles } from '@stay/styles';

const googleIcon = require('../../assets/images/google.png');

export default function RegisterScreen() {
  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
        backgroundColor: containerStyles.base.backgroundColor,
      }}
    >
      <RegisterForm
        googleIcon={googleIcon}
        onSubmit={() => console.log('register')}
        onLoginPress={() => console.log('go login')}
      />
    </View>
  );
}
