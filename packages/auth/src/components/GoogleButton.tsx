import { Pressable, Image, ImageSourcePropType } from 'react-native';
import { authStyles } from '@stay/styles';

type Props = {
  icon: ImageSourcePropType;
};

export function GoogleButton({ icon }: Props) {
  return (
    <Pressable style={authStyles.googleButton} onPress={() => {}}>
      <Image
        source={icon}
        style={{ width: 56, height: 56 }}
        resizeMode="contain"
      />
    </Pressable>
  );
}
