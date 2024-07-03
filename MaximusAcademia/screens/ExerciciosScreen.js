import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { db } from "../services/fireBaseConfig";
import {
  collection,
  query,
  where,
  getDocs,
  updateDoc,
  doc,
  arrayRemove,
} from "firebase/firestore";
import LoadingScreen from "./Loading";

const ExercicioScreen = ({ route, navigation }) => {
  const { uid, nomeTreino } = route.params;
  const [exercicios, setExercicios] = useState([]);
  const [editingName, setEditingName] = useState(false);
  const [novoNomeTreino, setNovoNomeTreino] = useState(nomeTreino);
  const [isPersonal, setIsPersonal] = useState(false);
  const [treinoId, setTreinoId] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      loadExercicios();
    });

    return unsubscribe;
  }, [navigation]);

  const loadExercicios = async () => {
    setIsLoading(true);
    try {
      const treinoQuery = query(
        collection(db, "treinos"),
        where("uid", "==", uid),
        where("nomeTreino", "==", nomeTreino)
      );
      const treinoSnapshot = await getDocs(treinoQuery);

      if (treinoSnapshot.empty) {
        console.log("Nenhum treino encontrado.");
        setIsLoading(false);
        return;
      }

      const treinoId = treinoSnapshot.docs[0].id;
      setTreinoId(treinoId);

      const treinoData = treinoSnapshot.docs[0].data();
      const exerciciosArray = treinoData.exercicios.map((exercicio, index) => ({
        ...exercicio,
        treinoId,
        idDocumento: treinoSnapshot.docs[0].id, // Adicionando o ID do documento
        index, // Adicionando o índice do exercício
      }));
      setExercicios(exerciciosArray);
    } catch (error) {
      console.error("Erro ao carregar exercícios:", error);
    }
    setIsLoading(false);
  };

  const handleNomeTreinoChange = async () => {
    setIsLoading(true);
    try {
      const treinoDocRef = doc(db, "treinos", treinoId);
      await updateDoc(treinoDocRef, { nomeTreino: novoNomeTreino });
      setEditingName(false);
      loadExercicios();
    } catch (error) {
      console.error("Erro ao atualizar o nome do treino:", error);
      setIsLoading(false);
    }
  };

  const handleConfirmNameChange = () => {
    setEditingName(false);
    handleNomeTreinoChange();
  };

  const handleExcluirExercicio = async (exercicioId) => {
    setIsLoading(true);
    try {
      const treinoDocRef = doc(db, "treinos", treinoId);
      const exercicioParaExcluir = exercicios.find(
        (exercicio) => exercicio.id === exercicioId
      );

      await updateDoc(treinoDocRef, {
        exercicios: arrayRemove(exercicioParaExcluir),
      });

      setExercicios(
        exercicios.filter((exercicio) => exercicio.id !== exercicioId)
      );
    } catch (error) {
      console.error("Erro ao excluir exercício:", error);
    }
    setIsLoading(false);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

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
        <View key={exercicio.index} style={styles.exercicioContainer}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Visualiza Exercicio", {
                exercicioIndex: exercicio.index,
                idTreino: treinoId,
                idusuario: uid,
              });
            }}
          >
            <Text style={styles.nomeExercicio}>{exercicio.nomeExercicio}</Text>
            <View style={styles.detailContainer}>
              <Text style={styles.detailText}>Carga: {exercicio.carga}</Text>
              <Text style={styles.detailText}>Séries: {exercicio.series}</Text>
              {exercicio.modo === "tempo" ? (
                <Text style={styles.detailText}>
                  Tempo: {exercicio.tempo} segundos
                </Text>
              ) : (
                <Text style={styles.detailText}>
                  Repetições: {exercicio.repeticoes}
                </Text>
              )}
            </View>
          </TouchableOpacity>
          {isPersonal && (
            <TouchableOpacity
              onPress={() => handleExcluirExercicio(exercicio.id)}
            >
              <Text style={styles.excluirButton}>Excluir</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  excluirButton: {
    color: "red",
    fontWeight: "bold",
    marginTop: 8,
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#222222",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
    color: "#2DCC70",
  },
  exercicioContainer: {
    backgroundColor: "#333333",
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  nomeExercicio: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#2DCC70",
  },
  detailContainer: {
    marginTop: 8,
  },
  detailText: {
    fontSize: 16,
    marginBottom: 4,
    color: "white",
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 16,
    paddingLeft: 8,
    backgroundColor: "white",
    color: "black",
  },
  editButton: {
    backgroundColor: "#2DCC70",
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  editButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  confirmButton: {
    backgroundColor: "#2DCC70",
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
    alignItems: "center",
  },
  confirmButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ExercicioScreen;
