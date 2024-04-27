import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { db, auth } from '../services/fireBaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { useNavigation } from '@react-navigation/native';

const TreinosScreen = () => {
  const [uid, setUid] = useState('');
  const [treinos, setTreinos] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUid(user.uid);
        loadTreinos(user.uid);
      } else {
        setUid('');
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const loadTreinos = async (uid) => {
    try {
      const q = query(collection(db, 'treinos'), where('uid', '==', uid), orderBy('nomeTreino'));

      const querySnapshot = await getDocs(q);

      const treinosArray = [];
      querySnapshot.forEach((doc) => {
        const treinoData = {
          id: doc.id,
          nomeTreino: doc.data().nomeTreino,
        };
        treinosArray.push(treinoData);
      });

      setTreinos(treinosArray);
    } catch (error) {
      console.error('Erro ao carregar treinos:', error);
    }
  };

  const handleProgress = () => {
    // Implemente a navegação para a tela de progresso de treino aqui
    // navigation.navigate('ProgressoTreino');
    console.log('Ver progresso de treino');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Meus Treinos</Text>
        <FlatList
          data={treinos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Exercicios', {
                  uid: uid,
                  nomeTreino: item.nomeTreino,
                })
              }
            >
              <View style={styles.treinoItem}>
                <Text style={styles.treinoText}>{item.nomeTreino}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={handleProgress}>
        <Text style={styles.buttonText}>Ver Progresso de Treino</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222222',
    padding: 16,
  },
  card: {
    marginBottom: 20,
    backgroundColor: '#333333',
    borderRadius: 10,
    padding: 15,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: 'white',
  },
  treinoItem: {
    backgroundColor: '#444444',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  treinoText: {
    fontSize: 16,
    color: 'white',
  },
  button: {
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TreinosScreen;
