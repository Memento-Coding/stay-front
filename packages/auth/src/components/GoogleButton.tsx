import { Pressable, Image, ImageSourcePropType } from 'react-native';
import { Text } from '@stay/ui';
import styles from '@stay/styles';

type Props = {
  icon: ImageSourcePropType;
};

export function GoogleButton({ icon }: Props) {
  return (
    <Pressable style={styles.googleButton} onPress={() => {}}>
      <Image
        source={icon}
        style={{ width: 56, height: 56 }}
        resizeMode="contain"
      />
    </Pressable>
  );
}
