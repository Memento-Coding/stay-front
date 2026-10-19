import Reactotron from 'reactotron-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import reactotronPluginZustand from 'reactotron-plugin-zustand';
import { useAuthStore, useOnboardingStore } from '@stay/store';

declare global {
  interface Console {
    tron: any;
  }
}

if (__DEV__) {
  Reactotron.setAsyncStorageHandler(AsyncStorage)
    .configure({
      name: 'Stay Mobile',
    })
    .useReactNative({
      asyncStorage: true,
      networking: {
        ignoreUrls: /symbolicate/,
      },
    })
    .use(
      reactotronPluginZustand({
        stores: [
          { name: 'auth', store: useAuthStore },
          { name: 'onboarding', store: useOnboardingStore },
        ],
        omitFunctionKeys: true,
      }),
    )
    .connect();

  Reactotron.clear?.();

  // @ts-ignore
  console.tron = Reactotron.log;
}

export default Reactotron;
