import { View, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { supportStyles } from '@stay/styles';

type SegmentOption = {
  key: string;
  label: string;
};

type SegmentedControlProps = {
  segments: SegmentOption[];
  activeSegment: string;
  onSegmentPress: (key: string) => void;
};

export default function SegmentedControl({ segments, activeSegment, onSegmentPress }: SegmentedControlProps) {
  return (
    <View style={supportStyles.segmentedContainer}>
      {segments.map((segment) => {
        const isActive = segment.key === activeSegment;
        return (
          <Pressable
            key={segment.key}
            style={[
              supportStyles.segmentedButton,
              isActive && supportStyles.segmentedButtonActive,
            ]}
            onPress={() => onSegmentPress(segment.key)}
          >
            <Text
              style={[
                supportStyles.segmentedButtonText,
                isActive && supportStyles.segmentedButtonTextActive,
              ]}
            >
              {segment.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
