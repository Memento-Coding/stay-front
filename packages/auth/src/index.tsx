import { View } from 'react-native';
import { Text, Button, Input } from '@stay/ui';
import { Mail, Lock } from 'lucide-react-native';

export function LoginScreen() {
  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
      }}
    >
      {/* Header */}
      <View style={{ alignItems: 'center', marginBottom: 32 }}>
        <Text variant="heading">
          Sign in now
        </Text>

        <Text variant="body">
          Please sign in to continue our app
        </Text>
      </View>

      {/* Form */}
      <View style={{ gap: 16 }}>
        <Input
          label="Email"
          placeholder="john@example.com"
          icon={Mail}
          keyboardType="email-address"
        />

        <Input
          label="Password"
          placeholder="********"
          icon={Lock}
          secureTextEntry
        />

        <View style={{ alignItems: 'flex-end' }}>
          <Text variant="caption">
            Forgot password?
          </Text>
        </View>
      </View>

      {/* Button */}
      <View style={{ marginTop: 24 }}>
        <Button onPress={() => { }}>
          Sign In
        </Button>
      </View>

      {/* Footer */}
      <View style={{ marginTop: 32, alignItems: 'center', gap: 8 }}>
        <Text variant="body">
          Don’t have an account? Sign up
        </Text>

        <Text variant="caption">
          Or connect
        </Text>

        {/* Social placeholders */}
        <View style={{ flexDirection: 'row', gap: 16, marginTop: 12 }}>
          <Button onPress={() => { }}>Twitter</Button>
        </View>
      </View>
    </View>
  );
}
