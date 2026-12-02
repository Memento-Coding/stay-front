import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';
import {
  Pressable,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
//@ts-ignore
import SearchIcon from "../../assets/search.svg";
//@ts-ignore
import CancelIcon from "../../assets/cancel.svg";
import { useColor } from '../../hooks/useColor';
import { t } from '@stay/i18n';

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

export const InputSearch: ForwardRefExoticComponent<
  InputSearchProps & RefAttributes<ComponentRef<typeof TextInput>>
> = forwardRef<ComponentRef<typeof TextInput>, InputSearchProps>(
  (
    {
      value,
      onChangeText,
      debounce = 400,
      onDebouncedChange,
      placeholder = t('ui.buscar'),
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

    // Colores del tema
    const borderColor = useColor('border');
    const cardColor = useColor('card');
    const blueColor = useColor('blue');
    const mutedColor = useColor('muted');
    const foregroundColor = useColor('foreground');
    const mutedForegroundColor = useColor('mutedForeground');
    const inputBgColor = useColor('input');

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
              backgroundColor: pressed ? inputBgColor : 'transparent',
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
      <View style={[{ width: '100%' } as ViewStyle, containerStyle]}>
        <Pressable
          style={[
            {
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: borderColor,
              borderRadius: 14,
              paddingHorizontal: 12,
              paddingVertical: 8,
              backgroundColor: cardColor,
            } as ViewStyle,
            isFocused && {
              borderColor: blueColor,
              backgroundColor: cardColor,
              shadowColor: blueColor,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 2,
            } as ViewStyle,
            disabled && {
              backgroundColor: mutedColor,
              opacity: 0.6,
            } as ViewStyle,
          ]}
          onPress={() => {
            if (!disabled && ref && 'current' in ref && ref.current) {
              ref.current.focus();
            }
          }}
          disabled={disabled}
        >
          <View style={{ marginRight: 8 }}>{searchIcon}</View>

          <TextInput
            ref={ref}
            style={[
              {
                flex: 1,
                fontSize: 16,
                color: foregroundColor,
                paddingVertical: 4,
              } as TextStyle,
              inputStyle,
            ]}
            value={internalValue}
            onChangeText={handleChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder}
            placeholderTextColor={mutedForegroundColor}
            editable={!disabled}
            returnKeyType="search"
            selectionColor={blueColor}
            {...props}
          />

          {clearButton()}
        </Pressable>
      </View>
    );
  }
);
