import { StyleSheet } from 'react-native';
import {
    createContainerStyles,
    createTextStyles,
    createButtonStyles,
    createImageStyles,
    createOnboardingStyles,
} from '@stay/styles';
import { useThemedStyles } from '@stay/theme';
import { useResponsiveSizes } from './hooks/useResponsiveSizes';

export function useOnboardingStyles() {
    const sizes = useResponsiveSizes();
    const containerStyles = useThemedStyles(createContainerStyles);
    const textStyles = useThemedStyles(createTextStyles);
    const buttonStyles = useThemedStyles(createButtonStyles);
    const imageStyles = useThemedStyles(createImageStyles);
    const onboardingStyles = useThemedStyles(createOnboardingStyles);

    return StyleSheet.create({
        // Estilos base reutilizados
        container: containerStyles.base,
        pagerView: containerStyles.pagerView,
        image: imageStyles.base,
        text: textStyles.base,
        
        // Estilos específicos de onboarding
        imageContainer: {
            width: '100%',
            height: sizes.image.height,
            justifyContent: 'center',
            alignItems: 'center',
        },
        title: {
            ...textStyles.base,
            position: 'absolute',
            top: sizes.title.top,
            left: sizes.title.left,
            fontSize: sizes.title.size,
            lineHeight: sizes.title.lineHeight,
            width: sizes.title.width,
            height: sizes.title.height,
        },
        button: {
            ...buttonStyles.base,
            position: 'absolute',
            justifyContent: 'center',
            alignItems: 'center',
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
            ...textStyles.button,
            fontSize: sizes.textButtonSize.fontSize,
        },
        // Estilos de paginación
        selectedDot: onboardingStyles.selectedDot,
        unselectedDot: onboardingStyles.unselectedDot,
    });
}