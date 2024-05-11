import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";

const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.loader}>Carregando</Text>
      <ActivityIndicator size="large" color="#2ecc71" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0)", // Fundo escuro
    alignItems: "center",
    justifyContent: "center",
  },
  loader: {
    width: "fit-content",
    fontWeight: "bold",
    fontFamily: "monospace",
    fontSize: 30,
    color: "#2ecc71", // Cor verde #2ecc71 para o texto de carregamento
    marginBottom: 20, // Espaço abaixo do texto de carregamento
    clipPath: "inset(0 3ch 0 0)",
    animationDuration: "1s",
    animationName: "loadingAnimation",
    animationTimingFunction: "steps(4)",
    animationIterationCount: "infinite",
  },
  "@keyframes loadingAnimation": {
    to: {
      clipPath: "inset(0 -1ch 0 0)",
    },
  },
});

export default LoadingScreen;
