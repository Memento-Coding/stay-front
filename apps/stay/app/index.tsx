import { View } from 'react-native';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
// import { LoadingView } from '@stay/ui';
// import { ForgotPasswordForm } from '@stay/auth';
// import { VerifyEmailCode } from '@stay/auth';
import { CreateNewPasswordForm } from '@stay/auth';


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
      <CreateNewPasswordForm />
    </View>
  );
}