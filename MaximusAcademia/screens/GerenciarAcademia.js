import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const GerenciarAcademiaScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.overlay} />
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Gerenciar Usuários')}
      >
        <Text style={styles.buttonText}>Gerenciar Usuários e Treinos</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Gerenciar Personais')}
      >
        <Text style={styles.buttonText}>Gerenciar Personais</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Gerenciar Mensalidades')}
      >
        <Text style={styles.buttonText}>Gerenciar Mensalidades</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Gerenciar Planos')}
      >
        <Text style={styles.buttonText}>Gerenciar Planos</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#222222', // Fundo escuro
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Sobreposição escura
  },
  button: {
    backgroundColor: '#2DCC70',
    borderRadius: 5,
    padding: 15,
    marginBottom: 20,
    height: 50,
    width: 250,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default GerenciarAcademiaScreen;
