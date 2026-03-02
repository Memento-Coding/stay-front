import { containerStyles } from "@stay/styles";
import { StyleSheet } from "react-native";

export const loadingStyles = StyleSheet.create({
  container: {
    backgroundColor: containerStyles.base.backgroundColor,
    flex: 1,
  },
  image: {
    width: 250,
    height: 250,
    alignSelf: "center",
    flex: 1
  },
});
