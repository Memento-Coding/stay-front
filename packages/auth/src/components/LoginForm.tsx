import { View } from 'react-native';
import { Text, Button, Input } from '@stay/ui';
import { Mail, Lock } from 'lucide-react-native';
import styles from '@stay/styles';
import { GoogleButton } from './GoogleButton';
import type { ImageSourcePropType } from 'react-native';

type LoginFormProps = {
  googleIcon: ImageSourcePropType;
  onSubmit?: () => void;
  onRegisterPress?: () => void;
  onForgotPasswordPress?: () => void;
};

export function LoginForm({
  googleIcon,
  onSubmit,
  onRegisterPress,
  onForgotPasswordPress,
}: LoginFormProps) {
  return (
    <View style={{ gap: 16 }}>
      {/* Encabezado */}
      <View style={{ alignItems: 'center', marginBottom: 32 }}>
        <Text variant="heading" style={styles.title}>
          Inicia sesión ahora
        </Text>

        <Text
          variant="body"
          style={[styles.title, { textAlign: 'center', marginTop: 41 }]}
        >
          Por favor inicia sesión para continuar en nuestra aplicación
        </Text>
      </View>

      {/* Formulario */}
      <View style={{ gap: 16 }}>
        <Input
          label="Email"
          placeholder="juan@example.com"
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
          <Text
            variant="caption"
            style={styles.text}
            onPress={onForgotPasswordPress}
          >
            ¿Olvidaste tu contraseña?
          </Text>
        </View>
      </View>

      {/* Botón */}
      <View style={{ marginTop: 24 }}>
        <Button onPress={onSubmit} style={styles.btnLogin}>
          Iniciar sesión
        </Button>
      </View>

      {/* Footer */}
      <View style={{ marginTop: 32, alignItems: 'center', gap: 8 }}>
        <Text variant="body" style={styles.title}>
          ¿No tienes una cuenta?{' '}
          <Text style={styles.text} onPress={onRegisterPress}>
            Regístrate
          </Text>
        </Text>

        <Text variant="caption" style={styles.title}>
          O conéctate
        </Text>

        <View style={{ flexDirection: 'row', gap: 16, marginTop: 12 }}>
          <GoogleButton icon={googleIcon} />
        </View>
      </View>
    </View>
  );
}
