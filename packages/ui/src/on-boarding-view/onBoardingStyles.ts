import { StyleSheet } from 'react-native';
import baseStyles from 'styles';
import { useResponsiveSizes } from './hooks/useResponsiveSizes';

export function useOnboardingStyles() {
    const sizes = useResponsiveSizes();

    return StyleSheet.create({
        ...baseStyles,
        imageContainer: {
            width: '100%',
            height: sizes.image.height,
            justifyContent: 'center',
            alignItems: 'center',
        },
        title: {
            ...baseStyles.text,
            position: 'absolute',
            top: sizes.title.top,
            left: sizes.title.left,
            fontSize: sizes.title.size,
            lineHeight: sizes.title.lineHeight,
            width: sizes.title.width,
            height: sizes.title.height,
        },
        button: {
            ...baseStyles.button,
            position: 'absolute',
            justifyContent: 'center',
            alignItems: 'center',
            top: sizes.button.top,
            left: sizes.button.left,
            width: sizes.button.width,
            height: sizes.button.height,
            padding: sizes.button.padding,
            borderRadius: sizes.button.borderRadius,
            gap: sizes.button.gap,
            bottom: sizes.button.bottom,

        },
        pagination: {
            position: 'absolute',
            top: sizes.paginationDotsContainer.top,
            bottom: sizes.paginationDotsContainer.bottom,
            left: sizes.paginationDotsContainer.left,
            width: sizes.paginationDotsContainer.width,
            height: sizes.paginationDotsContainer.height,
            alignItems: 'center',
        },
        dots: {
            width: sizes.paginationDots.width,
            height: sizes.paginationDots.height,
            marginHorizontal: sizes.paginationDots.spacing / 2,
        },
        textButton: {
            ...baseStyles.textButton,
            fontSize: sizes.textButtonSize.fontSize,
        },
    });
}