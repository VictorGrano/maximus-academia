import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const LoadingScreen = () => {
  const pulseAnimation = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnimation, {
          toValue: 1.2,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnimation, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      { iterations: -1 }
    ).start();
  }, [pulseAnimation]);

  return (
    <View style={styles.container}>
      <View style={styles.background}></View>
        <Animated.View style={{ transform: [{ scale: pulseAnimation }] }}>
          <Ionicons name="fitness" size={100} color="#2ecc71" />
          <Text style={styles.texto}>Carregando...</Text>
        </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#222222", // Defina a cor do fundo aqui
  },
  texto: {
    color: '#2ecc71',
    alignItems: "center",
    marginLeft: 10,
  }
});

export default LoadingScreen;
