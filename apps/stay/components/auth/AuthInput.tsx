import { useState } from 'react';
import { View, TextInput, TextInputProps, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { authStyles } from '@stay/styles';
import { colors } from '@stay/styles';
import { Eye, EyeOff } from 'lucide-react-native';

type AuthInputProps = Omit<TextInputProps, 'style'> & {
  label?: string;
  helper?: string;
  isPassword?: boolean;
};

export default function AuthInput({
  label,
  helper,
  isPassword = false,
  ...props
}: AuthInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(isPassword);

  return (
    <View style={authStyles.inputContainer}>
      {label && <Text style={authStyles.inputLabel}>{label}</Text>}
      <View
        style={[
          authStyles.inputWrapper,
          isFocused && authStyles.inputWrapperFocused,
        ]}
      >
        <TextInput
          style={authStyles.inputField}
          placeholderTextColor={colors.text.tertiary}
          secureTextEntry={isSecure}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        {isPassword && (
          <Pressable
            style={authStyles.inputIcon}
            onPress={() => setIsSecure(!isSecure)}
            hitSlop={10}
          >
            {isSecure ? (
              <EyeOff size={20} color={colors.text.tertiary} />
            ) : (
              <Eye size={20} color={colors.text.tertiary} />
            )}
          </Pressable>
        )}
      </View>
      {helper && <Text style={authStyles.inputHelper}>{helper}</Text>}
    </View>
  );
}
