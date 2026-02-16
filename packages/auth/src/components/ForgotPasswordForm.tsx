import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import LockImage from '../../../ui/src/assets/forgot-password-form/lock-reset-svgrepo-com.svg';
import { useForgotPasswordFormStyles } from '../../../ui/src/forgot-password-form/resetPasswordFormStyles';

export function ForgotPasswordForm() {
  const styles = useForgotPasswordFormStyles();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.backArrow}>{'<'}</Text>
      </View>

      <View style={styles.iconContainer}>
        <LockImage width={styles.icon.width} height={styles.icon.height} fill={styles.icon.color} />
      </View>

      <Text style={styles.title}>¿Olvidaste tu contraseña?</Text>
      <Text style={styles.text}>
        Introduce tu correo electrónico y te enviaremos un código para restablecer tu
        contraseña.
      </Text>

      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Correo electrónico</Text>
        <TextInput
          style={styles.input}
          placeholder="nombre@ejemplo.com"
          placeholderTextColor="#9b8f86"
          autoCapitalize="none"
          keyboardType="email-address"
          textContentType="emailAddress"
        />
      </View>

      <Pressable style={styles.button}>
        <Text style={styles.textButton}>Enviar código</Text>
      </Pressable>

      <Pressable>
        <Text style={styles.goToBackText}>Volver al inicio de sesión</Text>
      </Pressable>
    </View>
  );
}