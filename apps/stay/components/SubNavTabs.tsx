import { View, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { tripsStyles } from '@stay/styles';

type TabOption = {
  key: string;
  label: string;
};

type SubNavTabsProps = {
  tabs: TabOption[];
  activeTab: string;
  onTabPress: (key: string) => void;
};

export default function SubNavTabs({ tabs, activeTab, onTabPress }: SubNavTabsProps) {
  return (
    <View style={tripsStyles.subNavContainer}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            style={[tripsStyles.subNavTab, isActive && tripsStyles.subNavTabActive]}
            onPress={() => onTabPress(tab.key)}
          >
            <Text
              style={[
                tripsStyles.subNavTabText,
                isActive && tripsStyles.subNavTabTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
