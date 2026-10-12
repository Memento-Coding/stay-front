import { useState } from 'react';
import { View, Pressable } from 'react-native';
import { Text, Button, Input } from '@stay/ui';
import { Mail, Lock, User, FileText, IdCard } from 'lucide-react-native';
import { textStyles, authStyles } from '@stay/styles';
import { GoogleButton } from './GoogleButton';
import type { ImageSourcePropType } from 'react-native';

type Rol = 'Usuario' | 'Propietario';

/** Campos extra opcionales que dependen del rol seleccionado. */
export type RegisterExtras = {
  suscrito?: boolean;
  foto_nit?: string;
  foto_cedula?: string;
};

type RegisterFormProps = {
  googleIcon: ImageSourcePropType;
  onSubmit?: (
    nombre: string,
    correo_electronico: string,
    contrasena: string,
    rol: Rol,
    extras: RegisterExtras,
  ) => void;
  onLoginPress?: () => void;
  onGooglePress?: (rol: Rol) => void;
  loading?: boolean;
  googleLoading?: boolean;
  errorMessage?: string;
};

const MAX_FOTO_LEN = 500;

export function RegisterForm({
  googleIcon,
  onSubmit,
  onLoginPress,
  onGooglePress,
  loading = false,
  googleLoading = false,
  errorMessage,
}: RegisterFormProps) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState<Rol>('Usuario');
  const [suscrito, setSuscrito] = useState(false);
  const [fotoNit, setFotoNit] = useState('');
  const [fotoCedula, setFotoCedula] = useState('');
  const [touched, setTouched] = useState(false);

  const esPropietario = rol === 'Propietario';

  const nombreValid = nombre.trim().length > 0;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  // Política de contraseña de Cognito: min 8, mayúscula, minúscula y número.
  const passwordValid =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password);
  // Campos de Propietario: opcionales, pero si se diligencian no superan 500.
  const fotoNitValid = fotoNit.length <= MAX_FOTO_LEN;
  const fotoCedulaValid = fotoCedula.length <= MAX_FOTO_LEN;
  const extrasValid = !esPropietario || (fotoNitValid && fotoCedulaValid);
  const canSubmit =
    nombreValid && emailValid && passwordValid && extrasValid && !loading;

  const handleSubmit = () => {
    setTouched(true);
    if (!nombreValid || !emailValid || !passwordValid || !extrasValid) return;

    const extras: RegisterExtras = esPropietario
      ? {
          ...(fotoNit.trim() ? { foto_nit: fotoNit.trim() } : {}),
          ...(fotoCedula.trim() ? { foto_cedula: fotoCedula.trim() } : {}),
        }
      : { suscrito };

    onSubmit?.(nombre.trim(), email.trim(), password, rol, extras);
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
          icon={User}
          value={nombre}
          onChangeText={setNombre}
          editable={!loading}
          error={touched && !nombreValid ? 'Ingresa tu nombre' : undefined}
        />

        <Input
          label="Email"
          placeholder="ejemplo@gmail.com"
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

        {/* Selector de rol */}
        <View style={{ gap: 8 }}>
          <Text variant="caption" style={textStyles.title}>
            Tipo de cuenta
          </Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            {(['Usuario', 'Propietario'] as Rol[]).map((r) => {
              const selected = rol === r;
              return (
                <Pressable
                  key={r}
                  onPress={() => !loading && setRol(r)}
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: selected ? '#2f80ed' : '#d0d0d0',
                    backgroundColor: selected ? '#eaf2fd' : 'transparent',
                    alignItems: 'center',
                  }}
                >
                  <Text
                    variant="body"
                    style={{ color: selected ? '#2f80ed' : '#666' }}
                  >
                    {r}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Campos extra según el rol seleccionado */}
        {esPropietario ? (
          <>
            <Input
              label="NIT (foto)"
              placeholder="URL o referencia de la foto del NIT"
              icon={FileText}
              autoCapitalize="none"
              autoCorrect={false}
              value={fotoNit}
              onChangeText={setFotoNit}
              editable={!loading}
              maxLength={MAX_FOTO_LEN}
              error={
                touched && !fotoNitValid
                  ? 'Máximo 500 caracteres'
                  : undefined
              }
            />
            <Input
              label="Cédula (foto)"
              placeholder="URL o referencia de la foto de la cédula"
              icon={IdCard}
              autoCapitalize="none"
              autoCorrect={false}
              value={fotoCedula}
              onChangeText={setFotoCedula}
              editable={!loading}
              maxLength={MAX_FOTO_LEN}
              error={
                touched && !fotoCedulaValid
                  ? 'Máximo 500 caracteres'
                  : undefined
              }
            />
            <Text variant="caption" style={textStyles.base}>
              Estos documentos son opcionales y los puedes completar más tarde
            </Text>
          </>
        ) : (
          <Pressable
            onPress={() => !loading && setSuscrito((v) => !v)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <View
              style={{
                width: 22,
                height: 22,
                borderRadius: 6,
                borderWidth: 1,
                borderColor: suscrito ? '#2f80ed' : '#d0d0d0',
                backgroundColor: suscrito ? '#2f80ed' : 'transparent',
              }}
            />
            <Text variant="body" style={textStyles.title}>
              Quiero recibir novedades y recomendaciones
            </Text>
          </Pressable>
        )}
      </View>

      {/* Error de la API */}
      {errorMessage ? (
        <Text variant="caption" style={{ color: '#ff5a5f', textAlign: 'center' }}>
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
          <Text style={textStyles.base} onPress={onLoginPress}>
            Inicia sesión
          </Text>
        </Text>

        <Text variant="caption" style={textStyles.title}>
          O continúa con
        </Text>

        <View style={{ flexDirection: 'row', gap: 16, marginTop: 12 }}>
          <GoogleButton
            icon={googleIcon}
            onPress={() => onGooglePress?.(rol)}
            loading={googleLoading}
            disabled={loading}
          />
        </View>
      </View>
    </View>
  );
}
