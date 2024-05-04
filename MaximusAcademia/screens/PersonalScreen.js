<<<<<<< HEAD
import React from "react";
import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native";
=======
import React from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335

const PersonalDashboard = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Frase do Dia:</Text>
<<<<<<< HEAD
        <Text style={styles.text}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </Text>
=======
        <Text style={styles.text}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Quadro de Avisos:</Text>
        <Text style={styles.text}>Aviso 1</Text>
        <Text style={styles.text}>Aviso 2</Text>
        <Text style={styles.text}>Aviso 3</Text>
      </View>

      <TouchableOpacity
<<<<<<< HEAD
        onPress={() => navigation.navigate("CriaTreinos")}
        style={styles.button}
      >
        <Text>Criar Treinos</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Timer")}
      >
        <Text>Timer</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate("Biblioteca")}
        style={styles.button}
      >
=======
        style={styles.button} onPress={() => navigation.navigate('Timer')}>
        <Text>Timer</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Biblioteca')}
        style={styles.button}>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        <Text>Biblioteca de Exercícios</Text>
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
    padding: 20,
<<<<<<< HEAD
    backgroundColor: "#222222",
  },
  card: {
    marginBottom: 20,
    backgroundColor: "#333333",
=======
    backgroundColor: '#222222',
  },
  card: {
    marginBottom: 20,
    backgroundColor: '#333333',
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    borderRadius: 10,
    padding: 15,
  },
  heading: {
    fontSize: 20,
<<<<<<< HEAD
    fontWeight: "bold",
    marginBottom: 10,
    color: "white",
  },
  text: {
    fontSize: 16,
    color: "white",
  },
  button: {
    backgroundColor: "#2ecc71",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: 50,
    borderRadius: 10,
    marginBottom: 20,
  },
=======
    fontWeight: 'bold',
    marginBottom: 10,
    color: 'white',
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
  }
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
});

export default PersonalDashboard;
