import React from 'react';
import { View } from 'react-native';
import { useOnboardingStyles } from '../../../../../packages/ui/src/on-boarding-view/onBoardingStyles';

type PaginationDotsProps = {
	count: number;
	activeIndex: number;
};

export function PaginationDots({
	count,
	activeIndex
}: PaginationDotsProps) {
	const styles = useOnboardingStyles();
	return (
		<View style={{ flexDirection: 'row' }}>
			{Array.from({ length: count }).map((_, idx) => (
				<View
					key={idx}
					style={{
						width: styles.dots.width,
						height: styles.dots.height,
						borderRadius: Math.min(styles.dots.width, styles.dots.height) / 2,
						flexShrink: 0,
						backgroundColor: idx === activeIndex ? styles.selectedDot.color : styles.unselectedDot.color,
						marginHorizontal: styles.dots.marginHorizontal,
					}}
				/>
			))}
		</View>
	);
}

export default PaginationDots;
