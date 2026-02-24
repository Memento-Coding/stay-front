import { useState, useMemo } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Platform } from 'react-native';
import { ChevronLeft, EyeOff, Eye, CheckCircle2 } from 'lucide-react-native';
import { useCreateNewPasswordFormStyles } from '../../../ui/src/create-new-password-form/createNewPasswordFormStyles';

type PasswordStrength = 'weak' | 'medium' | 'strong' | null;

function getPasswordStrength(password: string): PasswordStrength {
  if (password.length === 0) return null;
  const hasMinLength = password.length >= 8;
  const hasSymbolAndNumber = /[0-9]/.test(password) && /[^a-zA-Z0-9]/.test(password);
  if (hasMinLength && hasSymbolAndNumber) return 'strong';
  if (hasMinLength || hasSymbolAndNumber) return 'medium';
  return 'weak';
}

function getStrengthLabel(strength: PasswordStrength): string {
  switch (strength) {
    case 'weak': return 'Débil';
    case 'medium': return 'Media';
    case 'strong': return 'Fuerte';
    default: return '';
  }
}

export function CreateNewPasswordForm() {
  const styles = useCreateNewPasswordFormStyles();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const hasMinLength = password.length >= 8;
  const hasSymbolAndNumber = /[0-9]/.test(password) && /[^a-zA-Z0-9]/.test(password);

  const strengthValueStyle =
    strength === 'strong' ? styles.strengthValueStrong :
    strength === 'medium' ? styles.strengthValueMedium :
    strength === 'weak' ? styles.strengthValueWeak : undefined;

  const progressBarFillStyle =
    strength === 'strong' ? styles.progressBarFillStrong :
    strength === 'medium' ? styles.progressBarFillMedium :
    strength === 'weak' ? styles.progressBarFillWeak : undefined;

  return (
    <View style={styles.container}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'}
      >
      {/* Header */}
      <View style={styles.headerRow}>
        <Pressable>
          <ChevronLeft size={styles.backArrow.width} color={styles.backArrow.color} />
        </Pressable>
        {/* Spacer for centering */}
        <View style={{ width: styles.backArrow.width }} />
      </View>

      {/* Title */}
      <Text style={styles.title}>Crea una nueva contraseña</Text>

      {/* Description */}
      <Text style={styles.text}>
        Tu nueva contraseña debe ser diferente a las anteriores y cumplir con los requisitos de seguridad.
      </Text>

      {/* New password field */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Nueva contraseña</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu contraseña"
            placeholderTextColor="#9CA3AF"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
          />
          <Pressable style={styles.eyeIconButton} onPress={() => setShowPassword(!showPassword)}>
            {showPassword ? (
              <Eye size={styles.eyeIcon.width} color={styles.eyeIcon.color} />
            ) : (
              <EyeOff size={styles.eyeIcon.width} color={styles.eyeIcon.color} />
            )}
          </Pressable>
        </View>
      </View>

      {/* Password strength */}
      {password.length > 0 && (
        <View style={styles.strengthContainer}>
          <View style={styles.strengthLabelRow}>
            <Text style={styles.strengthLabel}>Seguridad de la contraseña</Text>
            {strengthValueStyle && (
              <Text style={strengthValueStyle}>{getStrengthLabel(strength)}</Text>
            )}
          </View>
          <View style={styles.progressBarBackground}>
            {progressBarFillStyle && <View style={progressBarFillStyle} />}
          </View>
          <View style={styles.requirementsRow}>
            <View style={styles.requirementItem}>
              <CheckCircle2
                size={styles.checkIcon.width}
                color={hasMinLength ? '#FFFFFF' : styles.checkIconInactive.color}
                fill={hasMinLength ? styles.checkIcon.color : 'transparent'}
                style={{ marginRight: styles.checkIcon.marginRight }}
              />
              <Text style={hasMinLength ? styles.requirementTextActive : styles.requirementTextInactive}>
                8+ caracteres
              </Text>
            </View>
            <View style={styles.requirementItem}>
              <CheckCircle2
                size={styles.checkIcon.width}
                color={hasSymbolAndNumber ? '#FFFFFF' : styles.checkIconInactive.color}
                fill={hasSymbolAndNumber ? styles.checkIcon.color : 'transparent'}
                style={{ marginRight: styles.checkIcon.marginRight }}
              />
              <Text style={hasSymbolAndNumber ? styles.requirementTextActive : styles.requirementTextInactive}>
                Símbolo & número
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Confirm password field */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Confirmar contraseña</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Repite tu contraseña"
            placeholderTextColor="#9CA3AF"
            secureTextEntry={!showConfirmPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            autoCapitalize="none"
          />
          <Pressable style={styles.eyeIconButton} onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
            {showConfirmPassword ? (
              <Eye size={styles.eyeIcon.width} color={styles.eyeIcon.color} />
            ) : (
              <EyeOff size={styles.eyeIcon.width} color={styles.eyeIcon.color} />
            )}
          </Pressable>
        </View>
      </View>

      </ScrollView>

      {/* Submit button - fixed at bottom */}
      <View style={styles.buttonContainer}>
        <Pressable style={styles.button}>
          <Text style={styles.textButton}>Actualizar contraseña</Text>
        </Pressable>
      </View>
    </View>
  );
}