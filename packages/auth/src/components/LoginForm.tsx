import { useState } from 'react';
import { View } from 'react-native';
import { Text, Button, Input } from '@stay/ui';
import { Mail, Lock } from 'lucide-react-native';
import { createTextStyles, createAuthStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { GoogleButton } from './GoogleButton';
import type { ImageSourcePropType } from 'react-native';
import { t } from '@stay/i18n';

type LoginFormProps = {
  googleIcon: ImageSourcePropType;
  onSubmit?: (correo_electronico: string, contrasena: string) => void;
  onRegisterPress?: () => void;
  onForgotPasswordPress?: () => void;
  onGooglePress?: () => void;
  loading?: boolean;
  googleLoading?: boolean;
  errorMessage?: string;
  /** Correo prellenado (p.ej. al venir desde el registro). */
  initialEmail?: string;
  /** Mensaje informativo (p.ej. "Cuenta creada, inicia sesión"). */
  infoMessage?: string;
};

export function LoginForm({
  googleIcon,
  onSubmit,
  onRegisterPress,
  onForgotPasswordPress,
  onGooglePress,
  loading = false,
  googleLoading = false,
  errorMessage,
  initialEmail,
  infoMessage,
}: LoginFormProps) {
  const textStyles = useThemedStyles(createTextStyles);
  const authStyles = useThemedStyles(createAuthStyles);
  const { palette } = useTheme();
  const [email, setEmail] = useState(initialEmail ?? '');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const passwordValid = password.length >= 6;

  const handleSubmit = () => {
    setTouched(true);
    if (!emailValid || !passwordValid) return;
    onSubmit?.(email.trim(), password);
  };

  return (
    <View style={{ gap: 16 }}>
      {/* Encabezado */}
      <View style={{ alignItems: 'center', marginBottom: 32 }}>
        <Text variant="heading" style={textStyles.title}>
          {t('auth.iniciaAhora')}
        </Text>
        <Text
          variant="body"
          style={[textStyles.title, { textAlign: 'center', marginTop: 41 }]}
        >
          {t('auth.tuViaje')}
        </Text>
      </View>

      {/* Mensaje informativo (p.ej. cuenta creada) */}
      {infoMessage ? (
        <Text
          variant="caption"
          style={{ color: palette.colors.primary, textAlign: 'center' }}
        >
          {infoMessage}
        </Text>
      ) : null}

      {/* Formulario */}
      <View style={{ gap: 16 }}>
        <Input
          label={t('auth.correo')}
          placeholder="tu@correo.com"
          testID="login-email"
          icon={Mail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          onChangeText={setEmail}
          editable={!loading}
          error={touched && !emailValid ? t('auth.correoInvalido') : undefined}
        />
        <Input
          label={t('auth.contrasena')}
          placeholder="********"
          testID="login-password"
          icon={Lock}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          editable={!loading}
          error={
            touched && !passwordValid
              ? t('auth.min6')
              : undefined
          }
        />
        <View style={{ alignItems: 'flex-end' }}>
          <Text
            variant="caption"
            style={textStyles.base}
            onPress={onForgotPasswordPress}
          >
            {t('auth.olvidaste')}
          </Text>
        </View>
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
        >
          {t('auth.iniciarSesion')}
        </Button>
      </View>

      {/* Footer */}
      <View style={{ marginTop: 32, alignItems: 'center', gap: 8 }}>
        <Text variant="body" style={textStyles.title}>
          {t('auth.noTienesCuenta')}{' '}
          <Text
            style={[textStyles.base, { fontWeight: '700' }]}
            onPress={onRegisterPress}
          >
            {t('auth.registrate')}
          </Text>
        </Text>
        <Text variant="caption" style={textStyles.title}>
          {t('auth.oConectate')}
        </Text>
        <View style={{ flexDirection: 'row', gap: 16, marginTop: 12 }}>
          <GoogleButton
            icon={googleIcon}
            onPress={onGooglePress}
            loading={googleLoading}
            disabled={loading}
          />
        </View>
      </View>
    </View>
  );
}
