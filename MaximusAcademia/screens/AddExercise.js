import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { collection, getDocs, where, addDoc } from "firebase/firestore";
import { db } from "../services/fireBaseConfig"; // Certifique-se de importar o arquivo de configuração do Firebase
import { Ionicons } from "@expo/vector-icons";
import LoadingScreen from "./Loading";

const AddExerciseToTrainingScreen = ({ route, navigation }) => {
  const { uidUsuario, idPersonal } = route.params;
  const [exercises, setExercises] = useState([]);
  const [filteredExercises, setFilteredExercises] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExercises, setSelectedExercises] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getExercises();
    checkExistingTraining();
  }, []);

  const getExercises = async () => {
    setIsLoading(true);
    try {
      const exerciciosRef = collection(db, "exercicios");
      const exerciciosSnapshot = await getDocs(exerciciosRef);
      const exerciciosData = exerciciosSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setExercises(exerciciosData);
      setFilteredExercises(exerciciosData);
      setIsLoading(false);
    } catch (error) {
      console.error("Erro ao obter exercícios:", error);
    }
  };

  const checkExistingTraining = async () => {
    try {
      const treinosRef = collection(db, "treinos");
      const q = where("uid", "==", uidUsuario);
      const treinosSnapshot = await getDocs(treinosRef, q);
      const treinosData = treinosSnapshot.docs.map((doc) => doc.data());

      if (treinosData.length > 0) {
        const selectedExercisesMap = new Map();

        // Percorrer todos os treinos existentes
        treinosData.forEach((treino) => {
          if (treino.exercicios) {
            // Percorrer os exercícios de cada treino
            treino.exercicios.forEach((exercicio) => {
              const { id, carga, repeticoes, series } = exercicio;
              // Marcando o exercício como selecionado
              selectedExercisesMap.set(id, {
                isSelected: true,
                carga: carga || "",
                repeticoes: repeticoes || "",
                series: series || "",
              });
            });
          }
        });

        // Atualizar o estado dos exercícios selecionados
        const updatedExercises = exercises.map((exercise) => ({
          ...exercise,
          ...selectedExercisesMap.get(exercise.id),
        }));
        setSelectedExercises(updatedExercises);
      }
    } catch (error) {
      console.error("Erro ao verificar treinos existentes:", error);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    const filtered = exercises.filter((exercise) =>
      exercise.nomeExercicio.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredExercises(filtered);
  };

  const toggleExerciseSelection = (exercise) => {
    const isSelected = selectedExercises.some((item) => item.id === exercise.id);
    if (isSelected) {
      const updatedExercises = selectedExercises.filter(
        (item) => item.id !== exercise.id
      );
      setSelectedExercises(updatedExercises);
    } else {
      setSelectedExercises([...selectedExercises, exercise]);
    }
  };

  const handleSaveExercises = async () => {
    if (selectedExercises.length === 0) return;
  
    try {
      const treinoRef = collection(db, "treinos");
      const novoTreino = {
        uid: uidUsuario,
        exercicios: selectedExercises.map((exercise) => ({
          id: exercise.id,
          carga: exercise.carga || "",
          repeticoes: exercise.repeticoes || "",
          series: exercise.series || "",
        })),
      };
  
      await addDoc(treinoRef, novoTreino);
  
      console.log("Exercícios salvos com sucesso!");
      navigation.goBack();
    } catch (error) {
      console.error("Erro ao salvar exercícios:", error);
    }
  };

  if (isLoading) {
    return (<LoadingScreen></LoadingScreen>)
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Pesquisar exercícios..."
        onChangeText={handleSearch}
        value={searchQuery}
      />
      <FlatList
        data={filteredExercises}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.exerciseCard,
              selectedExercises.some((exercise) => exercise.id === item.id)
                ? styles.selectedExercise
                : null,
            ]}
            onPress={() => toggleExerciseSelection(item)}
          >
            <Image
              source={{ uri: item.urlImagem }}
              style={styles.exerciseImage}
            />
            <Text style={styles.exerciseName}>{item.nomeExercicio}</Text>
            <Text style={styles.exerciseMuscle}>{item.parteDoCorpo}</Text>
            {selectedExercises.some((exercise) => exercise.id === item.id) && (
              <View style={styles.selectedDataContainer}>
                <TextInput
                  style={styles.input}
                  placeholderTextColor="#fff"
                  placeholder="Carga"
                  keyboardType="numeric"
                  value={item.carga}
                  onChangeText={(text) =>
                    setSelectedExercises((prevExercises) =>
                      prevExercises.map((ex) =>
                        ex.id === item.id ? { ...ex, carga: text } : ex
                      )
                    )
                  }
                />
                <TextInput
                  style={styles.input}
                  placeholderTextColor="#fff"
                  placeholder="Séries"
                  keyboardType="numeric"
                  value={item.series}
                  onChangeText={(text) =>
                    setSelectedExercises((prevExercises) =>
                      prevExercises.map((ex) =>
                        ex.id === item.id ? { ...ex, series: text } : ex
                      )
                    )
                  }
                />
                <TextInput
                  style={styles.input}
                  placeholderTextColor="#fff"
                  placeholder="Repetições"
                  keyboardType="numeric"
                  value={item.repeticoes}
                  onChangeText={(text) =>
                    setSelectedExercises((prevExercises) =>
                      prevExercises.map((ex) =>
                        ex.id === item.id ? { ...ex, repeticoes: text } : ex
                      )
                    )
                  }
                />
              </View>
            )}
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSaveExercises}
      >
        <Text style={styles.saveButtonText}>Confirmar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222222",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  searchInput: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
    color: "#fff",
  },
  listContainer: {
    paddingBottom: 20,
  },
  exerciseCard: {
    flex: 0.5,
    marginBottom: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    position: "relative",
  },
  selectedExercise: {
    borderColor: "#2ecc71",
  },
  exerciseImage: {
    width: "100%",
    height: 200,
    marginBottom: 10,
    borderRadius: 5,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#fff",
  },
  exerciseMuscle: {
    fontSize: 14,
    color: "#aaa",
  },
  selectedDataContainer: {
    marginTop: 10,
  },
  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
    color: "#fff",
  },
  saveButton: {
    backgroundColor: "#2ecc71",
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 20,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
});

export default AddExerciseToTrainingScreen;
