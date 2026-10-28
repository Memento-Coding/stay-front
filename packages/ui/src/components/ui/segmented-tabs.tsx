import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';
import { View, Pressable, ViewStyle, TextStyle } from 'react-native';
import { Text } from './text';
import { useColor } from '../../hooks/useColor';
import { CORNERS } from '../../theme/globals';

export type SegmentedTabsVariant = 'underline' | 'filled';

export interface TabOption {
  key: string;
  label: string;
}

export interface SegmentedTabsProps {
  tabs: TabOption[];
  activeTab: string;
  onTabPress: (key: string) => void;
  variant?: SegmentedTabsVariant;
  containerStyle?: ViewStyle;
}

export const SegmentedTabs: ForwardRefExoticComponent<
  SegmentedTabsProps & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, SegmentedTabsProps>(
  ({ tabs, activeTab, onTabPress, variant = 'underline', containerStyle }, ref) => {
    const primaryColor = useColor('blue');
    const mutedColor = useColor('mutedForeground');
    const textColor = useColor('foreground');
    const cardColor = useColor('card');
    const secondaryColor = useColor('secondary');

    const isFilledVariant = variant === 'filled';

    const containerBaseStyle: ViewStyle = isFilledVariant
      ? {
          flexDirection: 'row',
          backgroundColor: secondaryColor,
          borderRadius: 12,
          padding: 4,
        }
      : {
          flexDirection: 'row',
          gap: 16,
        };

    const getTabStyle = (isActive: boolean): ViewStyle => {
      if (isFilledVariant) {
        return {
          flex: 1,
          paddingVertical: 8,
          alignItems: 'center',
          borderRadius: 8,
          ...(isActive ? { backgroundColor: primaryColor } : {}),
        };
      }
      return {
        paddingVertical: 8,
        paddingHorizontal: 4,
        ...(isActive ? { borderBottomWidth: 2, borderBottomColor: primaryColor } : {}),
      };
    };

    const getTextStyle = (isActive: boolean): TextStyle => {
      if (isFilledVariant) {
        return {
          fontSize: 14,
          fontWeight: isActive ? '700' : '500',
          color: isActive ? textColor : mutedColor,
        };
      }
      return {
        fontSize: 14,
        fontWeight: isActive ? '700' : '500',
        color: isActive ? primaryColor : mutedColor,
      };
    };

    return (
      <View ref={ref} style={[containerBaseStyle, containerStyle]}>
        {tabs.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <Pressable
              key={tab.key}
              style={getTabStyle(isActive)}
              onPress={() => onTabPress(tab.key)}
            >
              <Text style={getTextStyle(isActive)}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
    );
  }
);

SegmentedTabs.displayName = 'SegmentedTabs';
