import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SobreScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre</Text>
      <Text style={styles.text}>
        Esta aplicação foi desenvolvida para facilitar a interação entre usuários e fornecer funcionalidades úteis.
      </Text>
      <Text style={styles.text}>
        Versão: 1.0.0
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222222',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  text: {
    color: 'white',
    fontSize: 16,
    marginBottom: 10,
  },
});

export default SobreScreen;
