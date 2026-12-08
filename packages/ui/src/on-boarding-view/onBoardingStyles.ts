import { StyleSheet } from 'react-native';
import {
    createContainerStyles,
    createTextStyles,
    createButtonStyles,
    createImageStyles,
    createOnboardingStyles,
} from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { useResponsiveSizes } from './hooks/useResponsiveSizes';

/**
 * Texto legible sobre un color de fondo: blanco sobre fondos oscuros y
 * verde casi negro sobre fondos claros (luminancia relativa WCAG).
 */
function textoSobre(fondo: string): string {
    const hex = fondo.replace('#', '').slice(0, 6);
    if (hex.length !== 6) return '#FFFFFF';
    const canal = (i: number) => {
        const c = parseInt(hex.slice(i, i + 2), 16) / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    const luminancia = 0.2126 * canal(0) + 0.7152 * canal(2) + 0.0722 * canal(4);
    return luminancia > 0.35 ? '#06231A' : '#FFFFFF';
}

export function useOnboardingStyles() {
    const sizes = useResponsiveSizes();
    const { palette } = useTheme();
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
            // Antes usaba el color de texto general (verde oscuro) sobre el
            // botón verde: contraste ~2:1. Se calcula según el fondo del botón.
            color: textoSobre(palette.colors.button),
            fontSize: sizes.textButtonSize.fontSize,
        },
        // Estilos de paginación
        selectedDot: onboardingStyles.selectedDot,
        unselectedDot: onboardingStyles.unselectedDot,
    });
}