import { View } from 'react-native';
import { Text, Button, Input } from '@stay/ui';
import { Mail, Lock, User } from 'lucide-react-native';
import { textStyles, authStyles } from '@stay/styles';
import { GoogleButton } from './GoogleButton';
import type { ImageSourcePropType } from 'react-native';

type RegisterFormProps = {
  googleIcon: ImageSourcePropType;
  onSubmit?: () => void;
  onLoginPress?: () => void;
};

export function RegisterForm({
  googleIcon,
  onSubmit,
  onLoginPress,
}: RegisterFormProps) {
  return (
    <View style={{ gap: 16 }}>
      {/* Encabezado */}
      <View style={{ alignItems: 'center', marginBottom: 32 }}>
        <Text variant="heading" style={textStyles.title}>
          Regístrate ahora
        </Text>

        <Text
          variant="body"
          style={[textStyles.title, { textAlign: 'center', marginTop: 16 }]}
        >
          Por favor completa los datos y crea tu cuenta
        </Text>
      </View>

      {/* Formulario */}
      <View style={{ gap: 16 }}>
        <Input
          label="Nombre"
          placeholder="Leonardo Smith"
          icon={User}
        />

        <Input
          label="Email"
          placeholder="ejemplo@gmail.com"
          icon={Mail}
          keyboardType="email-address"
        />

        <Input
          label="Password"
          placeholder="********"
          icon={Lock}
          secureTextEntry
        />

        <Text variant="caption" style={textStyles.base}>
          La contraseña debe tener al menos 8 caracteres
        </Text>
      </View>

      {/* Botón */}
      <View style={{ marginTop: 24 }}>
        <Button onPress={onSubmit} style={authStyles.btnLogin}>
          Registrarse
        </Button>
      </View>

      {/* Footer */}
      <View style={{ marginTop: 32, alignItems: 'center', gap: 8 }}>
        <Text variant="body" style={textStyles.title}>
          ¿Ya tienes una cuenta?{' '}
          <Text style={textStyles.base} onPress={onLoginPress}>
            Inicia sesión
          </Text>
        </Text>

        <Text variant="caption" style={textStyles.title}>
          O continúa con
        </Text>

        <View style={{ flexDirection: 'row', gap: 16, marginTop: 12 }}>
          <GoogleButton icon={googleIcon} />
        </View>
      </View>
    </View>
  );
}
