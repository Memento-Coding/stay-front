import { useState } from 'react';
import { View } from 'react-native';
import { Text, Button, Input } from '@stay/ui';
import { Mail, Lock, User } from 'lucide-react-native';
import { createTextStyles, createAuthStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { GoogleButton } from './GoogleButton';
import type { ImageSourcePropType } from 'react-native';

type RegisterFormProps = {
  googleIcon: ImageSourcePropType;
  onSubmit?: (
    nombre: string,
    correo_electronico: string,
    contrasena: string,
  ) => void;
  onLoginPress?: () => void;
  onGooglePress?: () => void;
  loading?: boolean;
  googleLoading?: boolean;
  errorMessage?: string;
};

export function RegisterForm({
  googleIcon,
  onSubmit,
  onLoginPress,
  onGooglePress,
  loading = false,
  googleLoading = false,
  errorMessage,
}: RegisterFormProps) {
  const textStyles = useThemedStyles(createTextStyles);
  const authStyles = useThemedStyles(createAuthStyles);
  const { palette } = useTheme();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState(false);

  const nombreValid = nombre.trim().length > 0;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  // Política de contraseña de Cognito: min 8, mayúscula, minúscula y número.
  const passwordValid =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password);
  const canSubmit = nombreValid && emailValid && passwordValid && !loading;

  const handleSubmit = () => {
    setTouched(true);
    if (!nombreValid || !emailValid || !passwordValid) return;
    onSubmit?.(nombre.trim(), email.trim(), password);
  };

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
          testID="registro-nombre"
          icon={User}
          value={nombre}
          onChangeText={setNombre}
          editable={!loading}
          error={touched && !nombreValid ? 'Ingresa tu nombre' : undefined}
        />

        <Input
          label="Email"
          placeholder="ejemplo@gmail.com"
          testID="registro-email"
          icon={Mail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          onChangeText={setEmail}
          editable={!loading}
          error={touched && !emailValid ? 'Ingresa un correo válido' : undefined}
        />

        <Input
          label="Password"
          placeholder="********"
          testID="registro-password"
          icon={Lock}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          editable={!loading}
          error={
            touched && !passwordValid
              ? 'Mínimo 8 caracteres, con mayúscula, minúscula y número'
              : undefined
          }
        />

        {!touched || passwordValid ? (
          <Text variant="caption" style={textStyles.base}>
            La contraseña debe tener al menos 8 caracteres, con mayúscula,
            minúscula y número
          </Text>
        ) : null}
      </View>

      {/* Error de la API */}
      {errorMessage ? (
        <Text
          variant="caption"
          style={{ color: palette.colors.dangerAccent, textAlign: 'center' }}
        >
          {errorMessage}
        </Text>
      ) : null}

      {/* Botón */}
      <View style={{ marginTop: 24 }}>
        <Button
          onPress={handleSubmit}
          style={authStyles.btnLogin}
          loading={loading}
          disabled={!canSubmit}
        >
          Registrarse
        </Button>
      </View>

      {/* Footer */}
      <View style={{ marginTop: 32, alignItems: 'center', gap: 8 }}>
        <Text variant="body" style={textStyles.title}>
          ¿Ya tienes una cuenta?{' '}
          <Text
            style={[textStyles.base, { fontWeight: '700' }]}
            onPress={onLoginPress}
          >
            Inicia sesión
          </Text>
        </Text>

        <Text variant="caption" style={textStyles.title}>
          O continúa con
        </Text>

        <View style={{ flexDirection: 'row', gap: 16, marginTop: 12 }}>
          <GoogleButton
            icon={googleIcon}
            onPress={() => onGooglePress?.()}
            loading={googleLoading}
            disabled={loading}
          />
        </View>
      </View>
    </View>
  );
}
