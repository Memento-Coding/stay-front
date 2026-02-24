import {View} from 'react-native';
import { CreateNewPasswordForm } from '@stay/auth';

export default function CreateNewPasswordScreen() {
  return (
    <View style={{ flex: 1 }}>
      <CreateNewPasswordForm />
    </View>
  );
}