import React, { useMemo } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useOnboardingStyles } from '@stay/ui';

type PaginationDotsProps = {
  count: number;
  activeIndex: number;
};

export function PaginationDots({ count, activeIndex }: PaginationDotsProps) {
  const styles = useOnboardingStyles();

  const dotBaseStyle = useMemo((): ViewStyle => ({
    width: styles.dots.width,
    height: styles.dots.height,
    borderRadius: Math.min(styles.dots.width, styles.dots.height) / 2,
    flexShrink: 0,
    marginHorizontal: styles.dots.marginHorizontal,
  }), [styles.dots]);

  return (
    <View style={localStyles.container}>
      {Array.from({ length: count }).map((_, idx) => (
        <View
          key={idx}
          style={[
            dotBaseStyle,
            {
              backgroundColor: idx === activeIndex
                ? styles.selectedDot.color
                : styles.unselectedDot.color,
            },
          ]}
        />
      ))}
    </View>
  );
}

const localStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
});

export default PaginationDots;
