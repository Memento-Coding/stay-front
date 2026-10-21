"use client";

import React from "react";
import { Animated } from "react-native";
import { useLoadingStyles } from "./useLoading";

export const LoadingView = ({ visible = true }) => {
  const loadingStyles = useLoadingStyles();
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.5)).current;

  React.useEffect(() => {
    if (visible) {
      // Entrada: fade in + scale up
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }),
      ]).start();
    } else {
      // Salida: fade out + scale down
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.8,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;
  const asset = require("../assets/loading-image.png");

  return (
    <Animated.View style={loadingStyles.container}>
      <Animated.Image
        source={asset}
        style={loadingStyles.image}
        resizeMode="contain"
      />
    </Animated.View>
  );
};
