import { View } from 'react-native';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { LoadingView } from '@stay/ui';
// import { ForgotPasswordForm } from '@stay/auth';
// import { VerifyEmailCode } from '@stay/auth';
// import CreateNewPasswordScreen from './auth/create-new-password';
// import ForgotPasswordScreen from './auth/forgot-password-form';
import VerifyEmailCodeScreen from './auth/verify-email-code';


export default function App() {
  // const router = useRouter();

  // useEffect(() => {
  //   const timeoutId = setTimeout(() => {
  //     router.replace('/onboarding');
  //   }, 800);

  //   return () => clearTimeout(timeoutId);
  // }, [router]);

  return (
    <View style={{ flex: 1 }}>
      {/* <LoadingView /> */}
      {/* <ForgotPasswordForm /> */}
      {/* <VerifyEmailCode /> */}
      <VerifyEmailCodeScreen />
    </View>
  );
}