import {
  forwardRef,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';
import { View, TextInput, TextInputProps, Pressable, ViewStyle, TextStyle } from 'react-native';
import { Text } from './text';
import { useColor } from '../../hooks/useColor';
import { Eye, EyeOff } from 'lucide-react-native';

export interface AuthInputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  helper?: string;
  isPassword?: boolean;
  containerStyle?: ViewStyle;
}

export const AuthInput: ForwardRefExoticComponent<
  AuthInputProps & RefAttributes<ComponentRef<typeof TextInput>>
> = forwardRef<ComponentRef<typeof TextInput>, AuthInputProps>(
  ({ label, helper, isPassword = false, containerStyle, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isSecure, setIsSecure] = useState(isPassword);

    const borderColor = useColor('border');
    const primaryColor = useColor('blue');
    const foregroundColor = useColor('foreground');
    const mutedForegroundColor = useColor('mutedForeground');

    const wrapperStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: isFocused ? primaryColor : borderColor,
      borderRadius: 12,
      paddingHorizontal: 16,
      height: 52,
    };

    const inputStyle: TextStyle = {
      flex: 1,
      fontSize: 16,
      color: foregroundColor,
    };

    const labelStyle: TextStyle = {
      fontSize: 12,
      fontWeight: '600',
      color: primaryColor,
      letterSpacing: 0.5,
      marginBottom: 8,
    };

    const helperStyle: TextStyle = {
      fontSize: 12,
      color: mutedForegroundColor,
      marginTop: 8,
    };

    return (
      <View style={[{ marginBottom: 16 } as ViewStyle, containerStyle]}>
        {label && <Text style={labelStyle}>{label}</Text>}
        <View style={wrapperStyle}>
          <TextInput
            ref={ref}
            style={inputStyle}
            placeholderTextColor={mutedForegroundColor}
            secureTextEntry={isSecure}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
          {isPassword && (
            <Pressable
              onPress={() => setIsSecure(!isSecure)}
              hitSlop={10}
              style={{ marginLeft: 8 }}
            >
              {isSecure ? (
                <EyeOff size={20} color={mutedForegroundColor} />
              ) : (
                <Eye size={20} color={mutedForegroundColor} />
              )}
            </Pressable>
          )}
        </View>
        {helper && <Text style={helperStyle}>{helper}</Text>}
      </View>
    );
  }
);

AuthInput.displayName = 'AuthInput';
