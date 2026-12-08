import { createContainerStyles } from "@stay/styles";
import { useThemedStyles } from "@stay/theme";
import { StyleSheet } from "react-native";

export function useLoadingStyles() {
  const containerStyles = useThemedStyles(createContainerStyles);

  return StyleSheet.create({
    container: {
      backgroundColor: containerStyles.base.backgroundColor,
      flex: 1,
    },
    image: {
      width: 250,
      height: 250,
      alignSelf: "center",
      flex: 1,
    },
  });
}
