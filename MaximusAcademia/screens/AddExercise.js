import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  ScrollView,
} from "react-native";
import {
  collection,
  getDocs,
  where,
  addDoc,
  updateDoc,
  query,
  doc,
} from "firebase/firestore";
import { db } from "../services/fireBaseConfig";
import { Ionicons } from "@expo/vector-icons";
import LoadingScreen from "./Loading";

const AddExerciseToTrainingScreen = ({ route, navigation }) => {
  const { uidUsuario, idPersonal, nomeTreino } = route.params;
  const [exercises, setExercises] = useState([]);
  const [filteredExercises, setFilteredExercises] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ bodyPart: '', equipment: '', secondaryMuscles: '' });
  const [selectedExercises, setSelectedExercises] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const filterOptions = {
    bodyParts: ["waist", "upper legs", "back", "chest", "lower legs", "cardio"],
    equipment: ["body weight", "cable", "leverage machine", "medicine ball", "band", "stability ball"],
    secondaryMuscles: ["hip flexors", "lower back", "obliques", "hamstrings", "glutes", "biceps", "triceps", "shoulders"]
  };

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
      setIsLoading(false);
    }
  };

  const checkExistingTraining = async () => {
    try {
      const treinosRef = collection(db, "treinos");
      const treinoQuery = query(
        treinosRef,
        where("uid", "==", uidUsuario),
        where("nomeTreino", "==", nomeTreino)
      );
      const treinosSnapshot = await getDocs(treinoQuery);
      const treinosData = treinosSnapshot.docs.map((doc) => doc.data());

      if (treinosData.length > 0) {
        const selectedExercisesMap = new Map();

        treinosData.forEach((treino) => {
          if (treino.exercicios) {
            treino.exercicios.forEach((exercicio) => {
              const {
                id,
                carga,
                repeticoes,
                series,
                tempo,
                modo,
                nomeExercicio,
              } = exercicio;
              selectedExercisesMap.set(id, {
                id: id,
                isSelected: true,
                carga: carga || "",
                repeticoes: repeticoes || "",
                series: series || "",
                tempo: tempo || "",
                modo: modo || "repeticoes", // Default mode to "repeticoes"
                nomeExercicio: nomeExercicio || "",
              });
            });
          }
        });

        const updatedExercises = exercises.map((exercise) => ({
          ...exercise,
          ...selectedExercisesMap.get(exercise.id),
        }));
        setSelectedExercises([...selectedExercisesMap.values()]);
      }
    } catch (error) {
      console.error("Erro ao verificar treinos existentes:", error);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    filterExercises(query, filters.bodyPart, filters.equipment, filters.secondaryMuscles);
  };

  const filterExercises = (query, bodyPart, equipment, secondaryMuscles) => {
    const filtered = exercises.filter(exercise =>
      (exercise.name && exercise.name.toLowerCase().includes(query.toLowerCase())) &&
      (bodyPart ? exercise.bodyPart === bodyPart : true) &&
      (equipment ? exercise.equipment === equipment : true) &&
      (secondaryMuscles ? exercise.secondaryMuscles.includes(secondaryMuscles) : true)
    );
    setFilteredExercises(filtered);
  };

  const handleFilterChange = (type, value) => {
    const newFilters = { ...filters, [type]: value };
    setFilters(newFilters);
    filterExercises(searchQuery, newFilters.bodyPart, newFilters.equipment, newFilters.secondaryMuscles);
  };

  const handleClearFilters = () => {
    setFilters({ bodyPart: '', equipment: '', secondaryMuscles: '' });
    setFilteredExercises(exercises);
  };

  const toggleExerciseSelection = (exercise) => {
    const isSelected = selectedExercises.some(
      (item) => item.id === exercise.id
    );
    if (isSelected) {
      const updatedExercises = selectedExercises.filter(
        (item) => item.id !== exercise.id
      );
      setSelectedExercises(updatedExercises);
    } else {
      setSelectedExercises([...selectedExercises, { ...exercise, isSelected: true }]);
    }
  };

  const handleSaveExercises = async () => {
    if (selectedExercises.length === 0) return;
  
    try {
      const treinoRef = collection(db, "treinos");
      const treinoQuery = query(
        treinoRef,
        where("uid", "==", uidUsuario),
        where("nomeTreino", "==", nomeTreino)
      );
      const treinoSnapshot = await getDocs(treinoQuery);
  
      if (!treinoSnapshot.empty) {
        const treinoId = treinoSnapshot.docs[0].id;
        const treinoDocRef = doc(db, "treinos", treinoId);
        await updateDoc(treinoDocRef, {
          exercicios: selectedExercises.map((exercise) => ({
            id: exercise.id,
            carga: exercise.carga || "",
            repeticoes: exercise.repeticoes || "",
            series: exercise.series || "",
            tempo: exercise.tempo || "",
            modo: exercise.modo || "repeticoes",
            nomeExercicio: exercise.nomeExercicio || exercise.name || "",
          })),
        });
      } else {
        const novoTreino = {
          uid: uidUsuario,
          nomeTreino,
          exercicios: selectedExercises.map((exercise) => ({
            idExercicio: exercise.id,
            carga: exercise.carga || "",
            repeticoes: exercise.repeticoes || "",
            series: exercise.series || "",
            tempo: exercise.tempo || "",
            modo: exercise.modo || "tempo",
            nomeExercicio: exercise.nomeExercicio || exercise.name || "",
          })),
        };
        await addDoc(treinoRef, novoTreino);
      }
  
      console.log("Exercícios salvos com sucesso!");
      navigation.goBack();
    } catch (error) {
      console.error("Erro ao salvar exercícios:", error);
    }
  };

  const toggleMode = (exerciseId) => {
    setSelectedExercises((prevExercises) =>
      prevExercises.map((ex) =>
        ex.id === exerciseId
          ? {
              ...ex,
              modo: ex.modo === "repeticoes" ? "tempo" : "repeticoes",
              // Limpar valores de carga, séries, repetições e tempo ao alternar modo
              carga: "",
              series: "",
              repeticoes: "",
              tempo: "",
            }
          : ex
      )
    );
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Pesquisar exercícios..."
        onChangeText={handleSearch}
        value={searchQuery}
        placeholderTextColor="#999"
      />
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={styles.filterButton}
      >
        <Ionicons name="filter" size={20} color="#fff" />
        <Text style={styles.filterButtonText}>Filtrar</Text>
      </TouchableOpacity>
      <FlatList
        data={filteredExercises}
        numColumns={2}
        renderItem={({ item }) => {
          const selectedExercise = selectedExercises.find(
            (exercise) => exercise.id === item.id
          );
          return (
            <TouchableOpacity
              style={styles.exerciseCard}
              onPress={() => toggleExerciseSelection(item)}
            >
              <Image
                source={{ uri: item.gifUrl }}
                style={styles.exerciseImage}
              />
              <Text style={styles.exerciseName}>{item.name}</Text>
              <Text style={styles.exerciseMuscle}>{item.target}</Text>
              {selectedExercise && selectedExercise.isSelected && (
                <Ionicons
                  name="checkmark-circle"
                  size={24}
                  color="green"
                  style={styles.selectedIcon}
                />
              )}
              {selectedExercise && selectedExercise.isSelected && (
                <View style={styles.selectedDataContainer}>
                  <TextInput
                    style={styles.input}
                    placeholderTextColor="#fff"
                    placeholder="Carga"
                    keyboardType="numeric"
                    value={selectedExercise.carga}
                    onChangeText={(text) =>
                      setSelectedExercises((prevExercises) =>
                        prevExercises.map((ex) =>
                          ex.id === item.id ? { ...ex, carga: text } : ex
                        )
                      )
                    }
                  />
                  <TouchableOpacity
                    style={styles.toggleModeButton}
                    onPress={() => toggleMode(item.id)}
                  >
                    <Text style={styles.toggleModeButtonText}>
                      {selectedExercise.modo === "repeticoes"
                        ? "Alternar para Tempo"
                        : "Alternar para Repetições"}
                    </Text>
                  </TouchableOpacity>
                  <TextInput
                    style={styles.input}
                    placeholderTextColor="#fff"
                    placeholder="Séries"
                    keyboardType="numeric"
                    value={selectedExercise.series}
                    onChangeText={(text) =>
                      setSelectedExercises((prevExercises) =>
                        prevExercises.map((ex) =>
                          ex.id === item.id ? { ...ex, series: text } : ex
                        )
                      )
                    }
                  />
                  {selectedExercise.modo === "repeticoes" ? (
                    <>
                      <TextInput
                        style={styles.input}
                        placeholderTextColor="#fff"
                        placeholder="Repetições"
                        keyboardType="numeric"
                        value={selectedExercise.repeticoes}
                        onChangeText={(text) =>
                          setSelectedExercises((prevExercises) =>
                            prevExercises.map((ex) =>
                              ex.id === item.id
                                ? { ...ex, repeticoes: text }
                                : ex
                            )
                          )
                        }
                      />
                    </>
                  ) : (
                    <TextInput
                      style={styles.input}
                      placeholderTextColor="#fff"
                      placeholder="Tempo (segundos)"
                      keyboardType="numeric"
                      value={selectedExercise.tempo}
                      onChangeText={(text) =>
                        setSelectedExercises((prevExercises) =>
                          prevExercises.map((ex) =>
                            ex.id === item.id ? { ...ex, tempo: text } : ex
                          )
                        )
                      }
                    />
                  )}
                </View>
              )}
            </TouchableOpacity>
          );
        }}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
      <TouchableOpacity style={styles.saveButton} onPress={handleSaveExercises}>
        <Text style={styles.saveButtonText}>Confirmar</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <ScrollView>
              <Text style={styles.modalTitle}>Filtrar Exercícios</Text>
              <Text style={styles.modalSubtitle}>Parte do Corpo</Text>
              {filterOptions.bodyParts.map((bodyPart) => (
                <TouchableOpacity
                  key={bodyPart}
                  onPress={() => handleFilterChange('bodyPart', bodyPart)}
                  style={[styles.modalButton, filters.bodyPart === bodyPart && styles.modalButtonActive]}
                >
                  <Text style={styles.modalButtonText}>{bodyPart}</Text>
                </TouchableOpacity>
              ))}
              <Text style={styles.modalSubtitle}>Equipamento</Text>
              {filterOptions.equipment.map((equipment) => (
                <TouchableOpacity
                  key={equipment}
                  onPress={() => handleFilterChange('equipment', equipment)}
                  style={[styles.modalButton, filters.equipment === equipment && styles.modalButtonActive]}
                >
                  <Text style={styles.modalButtonText}>{equipment}</Text>
                </TouchableOpacity>
              ))}
              <Text style={styles.modalSubtitle}>Músculos Secundários</Text>
              {filterOptions.secondaryMuscles.map((muscle) => (
                <TouchableOpacity
                  key={muscle}
                  onPress={() => handleFilterChange('secondaryMuscles', muscle)}
                  style={[styles.modalButton, filters.secondaryMuscles === muscle && styles.modalButtonActive]}
                >
                  <Text style={styles.modalButtonText}>{muscle}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity
              onPress={handleClearFilters}
              style={[styles.modalCloseButton, { backgroundColor: '#e74c3c' }]}
            >
              <Text style={styles.modalCloseButtonText}>Limpar Filtros</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={[styles.modalCloseButton, { backgroundColor: '#2ecc71' }]}
            >
              <Text style={styles.modalCloseButtonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  selectedIcon: {
    position: "absolute",
    top: 10,
    right: 10,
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
  toggleModeButton: {
    backgroundColor: "#3498db",
    paddingVertical: 5,
    borderRadius: 5,
    marginBottom: 10,
  },
  toggleModeButtonText: {
    color: "#fff",
    textAlign: "center",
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
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2ecc71',
    padding: 8,
    borderRadius: 20,
    marginBottom: 20,
  },
  filterButtonText: {
    color: '#fff',
    marginLeft: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  modalView: {
    margin: 20,
    backgroundColor: '#333',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    width: '70%',
    height: '70%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#fff',
  },
  modalSubtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
    color: '#fff',
  },
  modalButton: {
    marginBottom: 5,
    width: '100%',
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#444',
    alignItems: 'center',
  },
  modalButtonActive: {
    backgroundColor: '#2ecc71',
  },
  modalButtonText: {
    color: '#fff',
  },
  modalCloseButton: {
    marginTop: 20,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    width: '100%',
  },
  modalCloseButtonText: {
    color: '#fff',
  },
});

export default AddExerciseToTrainingScreen;
