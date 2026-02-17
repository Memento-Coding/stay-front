import { StyleSheet } from 'react-native';
import baseStyles from '../../../styles';
import { useResponsiveSizes } from './hooks/useResponsiveSizes';

export function useCreateNewPasswordFormStyles() {
    const sizes = useResponsiveSizes();

    return StyleSheet.create({
        headerRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        backArrow: {
            ...baseStyles.backArrow,
            fontSize: sizes.backArrow.size,
            width: sizes.backArrow.width,
        },
        container: {
            ...baseStyles.container,
            flex: 1,
            paddingHorizontal: sizes.container.paddingHorizontal,
            paddingTop: sizes.container.paddingTop,
        },
        title: {
            ...baseStyles.text,
            fontSize: sizes.title.size,
            lineHeight: sizes.title.lineHeight,
            letterSpacing: sizes.title.letterSpacing,
            marginTop: sizes.title.marginTop,
            marginBottom: sizes.title.marginBottom,
        },
        text: {
            ...baseStyles.paragraph,
            fontSize: sizes.text.size,
            lineHeight: sizes.text.lineHeight,
            maxWidth: sizes.text.maxWidth,
            marginBottom: sizes.text.marginBottom,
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
        inputWrapper: {
            position: 'relative' as const,
            justifyContent: 'center',
        },
        input: {
            ...baseStyles.input,
            fontSize: sizes.input.size,
            height: sizes.input.height,
            borderWidth: sizes.input.borderWidth,
            borderRadius: sizes.input.borderRadius,
            paddingHorizontal: sizes.input.paddingHorizontal,
        },
        eyeIconButton: {
            position: 'absolute' as const,
            right: sizes.eyeIcon.right,
            alignSelf: 'center',
        },
        eyeIcon: {
            width: sizes.eyeIcon.size,
            height: sizes.eyeIcon.size,
            color: '#9CA3AF',
        },
        strengthContainer: {
            marginTop: sizes.strengthContainer.marginTop,
            marginBottom: sizes.strengthContainer.marginBottom,
        },
        strengthLabelRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: sizes.strengthLabelRow.marginBottom,
        },
        strengthLabel: {
            ...baseStyles.paragraph,
            fontSize: sizes.strengthLabel.size,
            lineHeight: sizes.strengthLabel.lineHeight,
        },
        strengthValueWeak: {
            fontFamily: 'Poppins_500Medium',
            fontSize: sizes.strengthValue.size,
            lineHeight: sizes.strengthValue.lineHeight,
            color: '#EF4444',
        },
        strengthValueMedium: {
            fontFamily: 'Poppins_500Medium',
            fontSize: sizes.strengthValue.size,
            lineHeight: sizes.strengthValue.lineHeight,
            color: '#F59E0B',
        },
        strengthValueStrong: {
            fontFamily: 'Poppins_500Medium',
            fontSize: sizes.strengthValue.size,
            lineHeight: sizes.strengthValue.lineHeight,
            color: '#22C55E',
        },
        progressBarBackground: {
            height: sizes.progressBar.height,
            borderRadius: sizes.progressBar.borderRadius,
            backgroundColor: '#E5E7EB',
            marginBottom: sizes.progressBar.marginBottom,
            overflow: 'hidden',
        },
        progressBarFillWeak: {
            height: '100%',
            width: '33%',
            borderRadius: sizes.progressBar.borderRadius,
            backgroundColor: '#EF4444',
        },
        progressBarFillMedium: {
            height: '100%',
            width: '66%',
            borderRadius: sizes.progressBar.borderRadius,
            backgroundColor: '#F59E0B',
        },
        progressBarFillStrong: {
            height: '100%',
            width: '100%',
            borderRadius: sizes.progressBar.borderRadius,
            backgroundColor: '#F97316',
        },
        requirementsRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: sizes.requirementsRow.gap,
        },
        requirementItem: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        checkIcon: {
            width: sizes.checkIcon.size,
            height: sizes.checkIcon.size,
            marginRight: sizes.checkIcon.marginRight,
            color: '#22C55E',
        },
        checkIconInactive: {
            width: sizes.checkIcon.size,
            height: sizes.checkIcon.size,
            marginRight: sizes.checkIcon.marginRight,
            color: '#9CA3AF',
        },
        requirementTextActive: {
            fontFamily: 'Poppins_400Regular',
            fontSize: sizes.requirementText.size,
            lineHeight: sizes.requirementText.lineHeight,
            color: '#22C55E',
        },
        requirementTextInactive: {
            fontFamily: 'Poppins_400Regular',
            fontSize: sizes.requirementText.size,
            lineHeight: sizes.requirementText.lineHeight,
            color: '#9CA3AF',
        },
        buttonContainer: {
            flex: 1,
            justifyContent: 'flex-end',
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
    });
}
