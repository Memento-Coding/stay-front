"use client";

import React from "react";
// @ts-expect-error: React Native types are not recognized in this context
import { TouchableOpacity, Text } from "react-native";
import styles from "../../styles/index"

interface ButtonProps {
  children: React.ReactNode;
  appName: string;
}

export const Button = ({ children, appName }: ButtonProps) => {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => alert(`Hello from your ${appName} app!`)}
    >
      <Text style={styles.text}>{children}</Text>
    </TouchableOpacity>
  );
};