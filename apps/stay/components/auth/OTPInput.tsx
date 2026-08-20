import { useRef, useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { authStyles } from '@stay/styles';
import { colors } from '@stay/styles';

type OTPInputProps = {
  length?: number;
  value: string;
  onChange: (value: string) => void;
};

export default function OTPInput({ length = 6, value, onChange }: OTPInputProps) {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const inputRef = useRef<TextInput>(null);

  const handlePress = () => {
    inputRef.current?.focus();
    setFocusedIndex(value.length < length ? value.length : length - 1);
  };

  const handleChange = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, '').slice(0, length);
    onChange(cleaned);
    setFocusedIndex(cleaned.length < length ? cleaned.length : null);
  };

  return (
    <View>
      <Pressable onPress={handlePress} style={authStyles.otpContainer}>
        {Array.from({ length }).map((_, index) => {
          const char = value[index] || '';
          const isFocused = focusedIndex === index;
          const isFilled = char !== '';

          return (
            <View
              key={index}
              style={[
                authStyles.otpBox,
                isFocused && authStyles.otpBoxFocused,
                isFilled && authStyles.otpBoxFilled,
              ]}
            >
              <Text style={authStyles.otpText}>{char}</Text>
            </View>
          );
        })}
      </Pressable>

      {/* Hidden input for keyboard */}
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={handleChange}
        onFocus={() => setFocusedIndex(value.length < length ? value.length : length - 1)}
        onBlur={() => setFocusedIndex(null)}
        keyboardType="number-pad"
        maxLength={length}
        style={{ position: 'absolute', opacity: 0, height: 0 }}
        caretHidden
        selectionColor={colors.primary}
      />
    </View>
  );
}
