import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, FlatList } from 'react-native';
import { collection, query, where, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../services/fireBaseConfig';

const DetalhesUsuarioScreen = ({ route, navigation }) => {
  const { uid } = route.params;
  const [usuario, setUsuario] = useState(null);
  const [treinos, setTreinos] = useState([]);

  const fetchData = async () => {
    try {
      const q = query(collection(db, 'usuarios'), where('uid', '==', uid));
      const qSnapshot = await getDocs(q);
      qSnapshot.forEach((doc) => {
        const userData = doc.data();
        setUsuario(userData);
        loadTreinos(userData.uid);
      });
    } catch (error) {
      console.error('Erro ao buscar dados do usuário:', error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchData();
    });

    return unsubscribe;
  }, [navigation, uid]);

  const loadTreinos = async (uid) => {
    try {
      const q = query(collection(db, 'treinos'), where('uid', '==', uid));
      const querySnapshot = await getDocs(q);

      const treinosArray = [];
      querySnapshot.forEach((doc) => {
        const treinoData = {
          id: doc.id,
          nomeTreino: doc.data().nomeTreino,
        };
        treinosArray.push(treinoData);
      });

      treinosArray.sort((a, b) => a.nomeTreino.localeCompare(b.nomeTreino));

      setTreinos(treinosArray);
    } catch (error) {
      console.error('Erro ao carregar treinos:', error);
    }
  };

<<<<<<< HEAD
=======
  const handleEdit = () => {
    navigation.navigate('Editar Info', { uid: uid });
  };

>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
  const handleDeleteTreino = async (treinoId) => {
    try {
      const treinoDocRef = doc(db, 'treinos', treinoId);
      await deleteDoc(treinoDocRef);
      // Recarregar os treinos após a exclusão
      loadTreinos(usuario.uid);
    } catch (error) {
      console.error('Erro ao excluir treino:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detalhes do Usuário</Text>
      <View style={styles.userInfo}>
        {usuario ? (
          <>
            <Text style={styles.detail}>Nome Completo: {usuario?.NomeCompleto ?? 'N/A'}</Text>
            <Text style={styles.detail}>Telefone: {usuario?.Telefone ?? 'N/A'}</Text>
            <Text style={styles.detail}>Email: {usuario?.Email ?? 'N/A'}</Text>
            <Text style={styles.detail}>É Personal: {usuario?.isPersonal ? 'Sim' : 'Não'}</Text>
          </>
        ) : (
          <ActivityIndicator size="large" color="purple" style={styles.loading} />
        )}
      </View>
<<<<<<< HEAD
=======
      <TouchableOpacity style={styles.largeButton} onPress={handleEdit}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Editar</Text>
      </TouchableOpacity>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
      <Text style={styles.sectionTitle}>Treinos</Text>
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
            <View style={styles.treinoCard}>
              <Text style={styles.treinoTitle}>{item.nomeTreino}</Text>
              <TouchableOpacity onPress={() => handleDeleteTreino(item.id)} style={styles.deleteButton}>
                <Text style={styles.deleteButtonText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
<<<<<<< HEAD
    backgroundColor: '#222222',
=======
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
<<<<<<< HEAD
    color: '#2ecc71', // Verde
  },
  userInfo: {
    padding: 16,
    backgroundColor: '#3D3D3D',
=======
    color: 'purple', // Verde
  },
  userInfo: {
    padding: 16,
    backgroundColor: 'white',
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    borderRadius: 8,
    marginBottom: 16,
  },
  detail: {
    fontSize: 18,
    marginBottom: 8,
<<<<<<< HEAD
    color: 'white',
=======
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
  },
  loading: {
    marginTop: 20,
  },
  largeButton: {
<<<<<<< HEAD
    backgroundColor: '#2ecc71',
=======
    backgroundColor: 'purple',
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    alignSelf: 'center',
    width: '95%',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    paddingVertical: 8,
<<<<<<< HEAD
    color: '#2ecc71', // Verde
=======
    color: 'purple', // Verde
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
  },
  treinoCard: {
    padding: 20, // Aumentei o padding
    marginBottom: 15,
<<<<<<< HEAD
    backgroundColor: '#3D3D3D',
=======
    backgroundColor: '#ffffff',
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    borderRadius: 8,
  },
  treinoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
<<<<<<< HEAD
    color: '#2ecc71', // Verde
=======
    color: 'purple', // Verde
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    paddingVertical: 10, // Ajustei o tamanho do botão
    paddingHorizontal: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 30,
  },
  deleteButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default DetalhesUsuarioScreen;
