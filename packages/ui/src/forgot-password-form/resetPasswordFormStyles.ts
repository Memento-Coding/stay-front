import { StyleSheet } from 'react-native';
import baseStyles from '../../../styles';
import { useResponsiveSizes } from './hooks/useResponsiveSizes';

export function useForgotPasswordFormStyles() {
    const sizes = useResponsiveSizes();

    return StyleSheet.create({
        ...baseStyles,
        headerRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        backArrow: {
            ...baseStyles.text,
            fontSize: sizes.backArrow.size,
            width: sizes.backArrow.width,
        },
        container: {
            ...baseStyles.container,
            paddingHorizontal: sizes.container.paddingHorizontal,
            paddingTop: sizes.container.paddingTop,
        },
        iconContainer: {
            ...baseStyles.iconContainerStyles,
            width: sizes.iconFrame.width,
            height: sizes.iconFrame.height,
            borderRadius: sizes.iconFrame.borderRadius,
            overflow: 'hidden',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
            marginBottom: sizes.iconFrame.marginBottom,
            marginTop: sizes.iconFrame.marginTop,
        },
        icon: {
            ...baseStyles.iconStyles,
            width: sizes.icon.width,
            height: sizes.icon.height,
        },
        title: {
            ...baseStyles.text,
            fontSize: sizes.title.size,
            lineHeight: sizes.title.lineHeight,
            letterSpacing: sizes.title.letterSpacing,
            marginBottom: sizes.title.marginBottom,
            maxWidth: sizes.title.maxWidth,
            alignSelf: 'center',
            textAlign: 'center',
        },
        text: {
            ...baseStyles.paragraph,
            fontSize: sizes.text.size,
            lineHeight: sizes.text.lineHeight,
            maxWidth: sizes.text.maxWidth,
            marginBottom: sizes.text.marginBottom,
            alignSelf: 'center',
            textAlign: 'center',
        },
        fieldContainer: {
            marginBottom: sizes.fieldContainer.marginBottom,
        },
        label: {
            ...baseStyles.label,
            fontSize: sizes.label.size,
            lineHeight: sizes.label.lineHeight,
            marginBottom: sizes.label.marginBottom,
        },
        input: {
            ...baseStyles.input,
            fontSize: sizes.input.size,
            height: sizes.input.height,
            borderWidth: sizes.input.borderWidth,
            borderRadius: sizes.input.borderRadius,
            paddingHorizontal: sizes.input.paddingHorizontal,
        },
        button: {
            ...baseStyles.buttonForm,
            height: sizes.button.height,
            borderRadius: sizes.button.borderRadius,
            alignItems: 'center',
            justifyContent: 'center',
            shadowOpacity: sizes.button.shadowOpacity,
            shadowRadius: sizes.button.shadowRadius,
            shadowOffset: sizes.button.shadowOffset,
            elevation: sizes.button.elevation,
            marginBottom: sizes.button.marginBottom,
        },
        textButton: {
            ...baseStyles.textButton,
            fontSize: sizes.textButton.size,
        },
        goToBackText: {
            ...baseStyles.label,
            fontSize: sizes.goToBackText.size,
            lineHeight: sizes.goToBackText.lineHeight,
            textAlign: 'center',
        }
    });
}