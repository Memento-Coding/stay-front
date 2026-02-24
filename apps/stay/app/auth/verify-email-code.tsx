import { View } from 'react-native';
import { VerifyEmailCode } from '@stay/auth';

export default function VerifyEmailCodeScreen() {
    return (
        <View style={{ flex: 1 }}>
            <VerifyEmailCode />
        </View>
    );
}