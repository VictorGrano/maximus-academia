import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const UserScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Frase do Dia:</Text>
        <Text style={styles.text}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.heading}>Quadro de Avisos:</Text>
        <Text style={styles.text}>Aviso 1</Text>
        <Text style={styles.text}>Aviso 2</Text>
        <Text style={styles.text}>Aviso 3</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Timer')}>
        <Text>Timer</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.heading}>Gráfico de Progresso:</Text>
        {/* Gráfico de progresso aqui */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222222',
    padding: 20,
    alignItems: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#333333',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    width: '100%',
  },
  text: {
    fontSize: 16,
    color: 'white',
  },
  button: {
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 50,
    borderRadius: 10,
    marginBottom: 20,
  },
});

export default UserScreen;
