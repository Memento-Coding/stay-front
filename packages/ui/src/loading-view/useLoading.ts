import styles from "../../../styles";
import { StyleSheet } from "react-native";

export const loadingStyles = StyleSheet.create({
  container: {
    backgroundColor: styles.container.backgroundColor,
    flex: 1,
  },
  image: {
    width: 250,
    height: 250,
    alignSelf: "center",
    flex: 1
  },
});
