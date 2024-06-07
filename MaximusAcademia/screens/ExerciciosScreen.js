import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { db, auth } from '../services/fireBaseConfig';
import { collection, query, where, getDocs, updateDoc, doc, addDoc, deleteDoc } from 'firebase/firestore';
import LoadingScreen from './Loading';

const ExercicioScreen = ({ route, navigation }) => {
  const { uid, nomeTreino } = route.params;
  const [exercicios, setExercicios] = useState([]);
  const [editingName, setEditingName] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [novoNomeTreino, setNovoNomeTreino] = useState(nomeTreino);
  const [isPersonal, setIsPersonal] = useState(false);
  const [treinoId, setTreinoId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const checkUserIsPersonal = async () => {
      try {
        const user = auth.currentUser;

        if (user) {
          const userCollection = collection(db, 'personal');
          const userQuery = query(userCollection, where('id_personal', '==', user.uid));
          const userSnapshot = await getDocs(userQuery);

          if (!userSnapshot.empty) {
            const userData = userSnapshot.docs[0].data();
            setIsPersonal(userData.tipoUsuario = true);
          }
        }
      } catch (error) {
        console.error('Erro ao verificar tipo de usuário:', error);
      }
    };

    checkUserIsPersonal();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadExercicios();
    });

    return unsubscribe;
  }, [navigation]);

  const loadExercicios = async () => {
    try {
      setIsLoading(true);
        const treinoQuery = query(
        collection(db, 'treinos'),
        where('uid', '==', uid),
        where('nomeTreino', '==', nomeTreino)
      );
      const treinoSnapshot = await getDocs(treinoQuery);
  
      if (treinoSnapshot.empty) {
        console.log('Nenhum treino encontrado.');
        return;
      }
  
      const treinoId = treinoSnapshot.docs[0].id;
      setTreinoId(treinoId);
  
      const exerciciosQuery = query(
        collection(db, 'treinos', treinoId, 'exercicios')
      );
      const exerciciosSnapshot = await getDocs(exerciciosQuery);
  
      const exerciciosArray = [];
      exerciciosSnapshot.forEach((doc) => {
        const exercicioData = {
          id: doc.id,
          exercicioId: doc.data().exercicioId,
          nomeExercicio: doc.data().nomeExercicio,
          carga: doc.data().carga,
          seriesExercicio: doc.data().series,
          repeticoesExercicio: doc.data().repeticoes,
        };
        exerciciosArray.push(exercicioData);
      });
      setExercicios(exerciciosArray);
      setIsLoading(false);
    } catch (error) {
      console.error('Erro ao carregar exercícios:', error);
    }
  };  

  const handleNomeTreinoChange = async () => {
    try {
      const treinoQuery = query(
        collection(db, 'treinos'),
        where('uid', '==', uid),
        where('nomeTreino', '==', nomeTreino)
      );
      const treinoSnapshot = await getDocs(treinoQuery);

      if (treinoSnapshot.empty) {
        console.log('Nenhum treino encontrado para atualizar o nome.');
        return;
      }

      const treinoDocRef = doc(db, 'treinos', treinoSnapshot.docs[0].id);
      await updateDoc(treinoDocRef, { nomeTreino: novoNomeTreino });
      setEditingName(false);
      loadExercicios();
    } catch (error) {
      console.error('Erro ao atualizar o nome do treino:', error);
    }
  };

  const handleConfirmNameChange = () => {
    setEditingName(false);
    handleNomeTreinoChange();
  };

  const handleExcluirExercicio = async (exercicioId) => {
    try {
      setIsLoading(true);
      const treinoQuery = query(
        collection(db, 'treinos'),
        where('uid', '==', uid),
        where('nomeTreino', '==', nomeTreino)
      );

      const treinoSnapshot = await getDocs(treinoQuery);

      if (treinoSnapshot.empty) {
        console.log('Nenhum treino encontrado para excluir exercício.');
        return;
      }

      const treinoId = treinoSnapshot.docs[0].id;
      const exercicioRef = doc(db, 'treinos', treinoId, 'exercicios', exercicioId);
      await deleteDoc(exercicioRef);

      const updatedExercicios = exercicios.filter(exercicio => exercicio.id !== exercicioId);
      setExercicios(updatedExercicios);
      setIsLoading(false);
    } catch (error) {
      console.error('Erro ao excluir exercício:', error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Detalhes do Treino</Text>

      {editingName && (
        <TextInput
          placeholder="Novo Nome do Treino"
          value={novoNomeTreino}
          onChangeText={(text) => setNovoNomeTreino(text)}
          style={styles.input}
        />
      )}

      {editingName && (
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={handleConfirmNameChange}
        >
          <Text style={styles.confirmButtonText}>Confirmar</Text>
        </TouchableOpacity>
      )}

      {isPersonal && !editingName && (
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => setEditingName(true)}
        >
          <Text style={styles.editButtonText}>Editar Nome do Treino</Text>
        </TouchableOpacity>
      )}

{exercicios.map((exercicio) => (
        <TouchableOpacity
          key={exercicio.id}
          style={styles.exercicioContainer}
          onPress={() => {
            setSelectedExercise(exercicio);
            navigation.navigate('Visualiza Exercicio', { exercicio: exercicio.id,  idTreino: treinoId, idusuario: uid });
          }}
        >
          <Text style={styles.nomeExercicio}>{exercicio.nomeExercicio}</Text>
          <View style={styles.detailContainer}>
            <Text style={styles.detailText}>Carga: {exercicio.carga}</Text>
            <Text style={styles.detailText}>Séries: {exercicio.seriesExercicio}</Text>
            <Text style={styles.detailText}>Repetições: {exercicio.repeticoesExercicio}</Text>
          </View>
          {isPersonal && (
            <TouchableOpacity onPress={() => handleExcluirExercicio(exercicio.id)}>
              <Text style={styles.excluirButton}>Excluir</Text>
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  excluirButton: {
    color: 'red',
    fontWeight: 'bold',
    marginTop: 8,
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#222222',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#2ecc71', // Verde
  },
  exercicioContainer: {
    backgroundColor: '#333333',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  nomeExercicio: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2ecc71', // Verde
  },
  detailContainer: {
    marginTop: 8,
  },
  detailText: {
    fontSize: 16,
    marginBottom: 4,
    color: 'white',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 16,
    paddingLeft: 8,
    backgroundColor: 'white',
    color: 'black',
  },
  editButton: {
    backgroundColor: '#2ecc71', // Verde
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  editButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  confirmButton: {
    backgroundColor: '#2ecc71', // Verde
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ExercicioScreen;
