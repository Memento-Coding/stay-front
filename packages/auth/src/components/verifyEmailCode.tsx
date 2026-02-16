import { View, Text, TextInput, Pressable } from 'react-native';
import { useVerifyEmailCodeStyles } from '../../../ui/src/verify-email-code/verifyEmailCodeStyles';
import { useState, useRef, useEffect, useCallback } from 'react';

const CODE_LENGTH = 6;
const RESEND_SECONDS = 60;

type VerifyEmailCodeProps = {
  onVerify?: (code: string) => void;
  onResend?: () => void;
  onGoBack?: () => void;
};

export function VerifyEmailCode({ onVerify, onResend, onGoBack }: VerifyEmailCodeProps) {
  const styles = useVerifyEmailCodeStyles();
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(''));
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const formattedTime = `${String(Math.floor(countdown / 60)).padStart(2, '0')}:${String(countdown % 60).padStart(2, '0')}`;

  const handleChange = useCallback((text: string, index: number) => {
    if (text.length > 1) {
      // Handle paste
      const chars = text.replace(/[^0-9]/g, '').split('').slice(0, CODE_LENGTH);
      const newCode = [...code];
      chars.forEach((char, i) => {
        if (index + i < CODE_LENGTH) {
          newCode[index + i] = char;
        }
      });
      setCode(newCode);
      const nextIndex = Math.min(index + chars.length, CODE_LENGTH - 1);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    const digit = text.replace(/[^0-9]/g, '');
    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);

    if (digit && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }, [code]);

  const handleKeyPress = useCallback((e: { nativeEvent: { key: string } }, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      const newCode = [...code];
      newCode[index - 1] = '';
      setCode(newCode);
    }
  }, [code]);

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(RESEND_SECONDS);
    setCode(Array(CODE_LENGTH).fill(''));
    inputRefs.current[0]?.focus();
    onResend?.();
  };

  const handleVerify = () => {
    const fullCode = code.join('');
    if (fullCode.length === CODE_LENGTH) {
      onVerify?.(fullCode);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Pressable onPress={onGoBack}>
          <Text style={styles.backArrow}>{'←'}</Text>
        </Pressable>
      </View>

      {/* Title */}
      <Text style={styles.title}>Verifica tu correo</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Hemos enviado un código de 6 dígitos a tu correo electrónico.
      </Text>

      {/* Code inputs */}
      <View style={styles.codeContainer}>
        {Array.from({ length: CODE_LENGTH }).map((_, index) => (
          <TextInput
            key={index}
            ref={(ref) => { inputRefs.current[index] = ref; }}
            style={styles.codeInput}
            value={code[index]}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="number-pad"
            maxLength={index === 0 ? CODE_LENGTH : 1}
            autoFocus={index === 0}
          />
        ))}
      </View>

      {/* Resend code */}
      <Pressable onPress={handleResend} disabled={countdown > 0}>
        <Text style={styles.resendText}>
          Reenviar código ({formattedTime})
        </Text>
      </Pressable>

      {/* Expiration text */}
      <Text style={styles.expirationText}>
        El código expirará en 10 minutos. No compartas este código con nadie.
      </Text>

      {/* Verify button */}
      <View style={styles.buttonContainer}>
        <Pressable style={styles.button} onPress={handleVerify}>
          <Text style={styles.textButton}>Verificar código</Text>
        </Pressable>
      </View>
    </View>
  );
}

