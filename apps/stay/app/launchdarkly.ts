import {
  AutoEnvAttributes,
  ReactNativeLDClient,
} from '@launchdarkly/react-native-client-sdk';

const ldKey = process.env.EXPO_PUBLIC_LD_MOBILE_KEY;

if (!ldKey) {
  throw new Error('LaunchDarkly key is missing');
}

export const ldClient = new ReactNativeLDClient(ldKey, AutoEnvAttributes.Enabled, {
  debug: true,
  applicationInfo: {
    id: 'ld-rn-test-app',
    version: '0.0.1',
  },
});