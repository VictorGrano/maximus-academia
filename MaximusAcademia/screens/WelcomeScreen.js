import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Animated, Easing } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  const subtitleWords = ['Cresça', 'Evolua', 'Conquiste', 'Supere-se', 'Persista'];

  const [currentSubtitleIndex, setCurrentSubtitleIndex] = useState(0);
  const [opacityAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    const interval = setInterval(changeSubtitle, 2000);
    return () => clearInterval(interval);
  }, []);

  const changeSubtitle = () => {
    setCurrentSubtitleIndex((prevIndex) => (prevIndex + 1) % subtitleWords.length);
    startAnimation();
  };

  const startAnimation = () => {
    Animated.sequence([
      Animated.timing(
        opacityAnim,
        {
          toValue: 1,
          duration: 500,
          easing: Easing.linear,
          useNativeDriver: true,
        }
      ),
      Animated.delay(1000),
      Animated.timing(
        opacityAnim,
        {
          toValue: 0,
          duration: 500,
          easing: Easing.linear,
          useNativeDriver: true,
        }
      ),
    ]).start();
  };

  const handleContinue = () => {
    navigation.navigate('Register');
  };

  return (
    <ImageBackground
      source={require('../imgs/imagem_entrada.jpg')} // Substitua pelo caminho para sua imagem de fundo
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Bem-Vindo ao Nosso App de Academia</Text>
        <Animated.View style={[styles.subtitleContainer, { opacity: opacityAnim }]}>
          <Text style={styles.subtitle}>{subtitleWords[currentSubtitleIndex]}</Text>
        </Animated.View>
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.buttonText}>Continuar</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitleContainer: {
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 24,
    color: '#2ecc71',
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
  continueButton: {
    backgroundColor: '#2ecc71',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
  },
});

export default WelcomeScreen;