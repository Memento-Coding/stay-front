import {
  forwardRef,
  useRef,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';
import { View, TextInput, Pressable, ViewStyle, TextStyle } from 'react-native';
import { Text } from './text';
import { useColor } from '../../hooks/useColor';

export interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
}

export const OTPInput: ForwardRefExoticComponent<
  OTPInputProps & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, OTPInputProps>(
  ({ length = 6, value, onChange }, ref) => {
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
    const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

    const borderColor = useColor('border');
    const primaryColor = useColor('blue');
    const secondaryColor = useColor('teal');
    const foregroundColor = useColor('foreground');

    const handlePress = () => {
      inputRef.current?.focus();
      setFocusedIndex(value.length < length ? value.length : length - 1);
    };

    const handleChange = (text: string) => {
      const cleaned = text.replace(/[^0-9]/g, '').slice(0, length);
      onChange(cleaned);
      setFocusedIndex(cleaned.length < length ? cleaned.length : null);
    };

    const containerStyle: ViewStyle = {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 8,
      marginBottom: 24,
    };

    const getBoxStyle = (isFocused: boolean, isFilled: boolean): ViewStyle => ({
      width: 48,
      height: 56,
      borderWidth: 1,
      borderColor: isFilled ? secondaryColor : isFocused ? primaryColor : borderColor,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    });

    const textStyle: TextStyle = {
      fontSize: 24,
      fontWeight: '700',
      color: foregroundColor,
    };

    const hiddenInputStyle: ViewStyle = {
      position: 'absolute',
      opacity: 0,
      height: 0,
    };

    return (
      <View ref={ref}>
        <Pressable onPress={handlePress} style={containerStyle}>
          {Array.from({ length }).map((_, index) => {
            const char = value[index] || '';
            const isFoc = focusedIndex === index;
            const isFilled = char !== '';

            return (
              <View key={index} style={getBoxStyle(isFoc, isFilled)}>
                <Text style={textStyle}>{char}</Text>
              </View>
            );
          })}
        </Pressable>

        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={handleChange}
          onFocus={() => setFocusedIndex(value.length < length ? value.length : length - 1)}
          onBlur={() => setFocusedIndex(null)}
          keyboardType="number-pad"
          maxLength={length}
          style={hiddenInputStyle}
          caretHidden
          selectionColor={primaryColor}
        />
      </View>
    );
  }
);

OTPInput.displayName = 'OTPInput';
