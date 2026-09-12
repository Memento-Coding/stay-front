import { Pressable, Image, ImageSourcePropType } from 'react-native';
import { buttonStyles } from '@stay/styles';

type Props = {
  icon: ImageSourcePropType;
};

export function GoogleButton({ icon }: Props) {
  return (
    <Pressable style={buttonStyles.google} onPress={() => {}}>
      <Image
        source={icon}
        style={{ width: 56, height: 56 }}
        resizeMode="contain"
      />
    </Pressable>
  );
}
