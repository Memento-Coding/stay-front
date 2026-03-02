import { forwardRef, useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
  GestureResponderEvent,
} from 'react-native';
//@ts-ignore
import SearchIcon from "../../assets/search.svg";
//@ts-ignore
import CancelIcon from "../../assets/cancel.svg";
import { colors } from '../../../../styles/colors';

interface InputSearchProps extends Omit<TextInputProps, 'style'> {
  value: string;
  onChangeText: (text: string) => void;
  debounce?: number;
  onDebouncedChange?: (text: string) => void;
  placeholder?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  disabled?: boolean;
}

export const InputSearch = forwardRef<TextInput, InputSearchProps>(
  (
    {
      value,
      onChangeText,
      debounce = 400,
      onDebouncedChange,
      placeholder = 'Buscar...',
      containerStyle,
      inputStyle,
      disabled = false,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(value);
    const [isFocused, setIsFocused] = useState(false);

    // Sync con prop externa
    useEffect(() => {
      setInternalValue(value);
    }, [value]);

    // Debounce handler
    const debouncedHandler = useMemo(() => {
      if (!onDebouncedChange) return undefined;
      let timeout: NodeJS.Timeout;
      return (text: string) => {
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(() => onDebouncedChange(text), debounce);
      };
    }, [debounce, onDebouncedChange]);

    const handleChangeText = (text: string) => {
      setInternalValue(text);
      onChangeText(text);
      debouncedHandler?.(text);
    };

    const handleFocus = (e: any) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: any) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    // Botón clear
    const clearButton = () => {
      if (!internalValue) return null;
      return (
        <Pressable
          onPress={() => {
            handleChangeText('');
            if (ref && 'current' in ref && ref.current) {
              ref.current.focus();
            }
          }}
          hitSlop={10}
          style={({ pressed }) => [
            {
              padding: 4,
              borderRadius: 999,
              backgroundColor: pressed ? '#E5E7EB' : 'transparent',
            },
          ]}
        >
          <CancelIcon
            width={16}
            height={16}
          />
        </Pressable>
      );
    };

    // Icono search simple (SVG básico)
    const searchIcon = (
      <SearchIcon
        width={20}
        height={20}
      />
    );

    return (
      <View style={[styles.container, containerStyle]}>
        <Pressable
          style={[
            styles.inputContainer,
            isFocused && styles.focusedContainer,
            disabled && styles.disabledContainer,
          ]}
          onPress={() => {
            if (!disabled && ref && 'current' in ref && ref.current) {
              ref.current.focus();
            }
          }}
          disabled={disabled}
        >
          <View style={styles.icon}>{searchIcon}</View>

          <TextInput
            ref={ref}
            style={[styles.input, inputStyle]}
            value={internalValue}
            onChangeText={handleChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder}
            placeholderTextColor="#9CA3AF"
            editable={!disabled}
            returnKeyType="search"
            selectionColor={colors.primary}
            {...props}
          />

          {clearButton()}
        </Pressable>
      </View>
    );
  }
);

const styles = {
  container: {
    width: '100%',
  } as ViewStyle,
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F7F7F9',
  } as ViewStyle,
  focusedContainer: {
    borderColor: '#3B82F6',
    backgroundColor: '#F0F9FF',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  } as ViewStyle,
  disabledContainer: {
    backgroundColor: '#F3F4F6',
    opacity: 0.6,
  } as ViewStyle,
  icon: {
    marginRight: 8,
  } as ViewStyle,
  input: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    paddingVertical: 4,
  } as TextStyle,
};
