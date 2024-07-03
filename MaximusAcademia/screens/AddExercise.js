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
import { Provider, Menu } from "react-native-paper";
import LoadingScreen from "./Loading";

const AddExerciseToTrainingScreen = ({ route, navigation }) => {
  const { uidUsuario, idPersonal, nomeTreino } = route.params;
  const [exercises, setExercises] = useState([]);
  const [filteredExercises, setFilteredExercises] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ bodyPart: '', equipment: '', target: '' });
  const [selectedExercises, setSelectedExercises] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [bodyPartMenuVisible, setBodyPartMenuVisible] = useState(false);
  const [equipmentMenuVisible, setEquipmentMenuVisible] = useState(false);
  const [targetMenuVisible, setTargetMenuVisible] = useState(false);

  const filterOptions = {
    bodyParts: [
      "Braços",
      "Braços Inferiores",
      "Cardio",
      "Cintura",
      "Costas",
      "Ombros",
      "Parte Superior Das Pernas",
      "Peito",
      "Pernas Inferiores",
      "Pescoço"
    ],
    equipment: [
      "Barra",
      "Barra EZ",
      "Barra Olímpica",
      "Bicicleta Ergométrica",
      "Bola Bosu",
      "Bola de Estabilidade",
      "Bola Medicinal",
      "Cabo",
      "Corda de Batalha",
      "Elíptico",
      "Escada (Stairmill)",
      "Faixa de Resistência",
      "Faixa Elástica",
      "Foam Roller",
      "Halteres",
      "Kettlebell",
      "Máquina Assistida",
      "Máquina Leverage",
      "Marreta",
      "Peso Adicional",
      "Peso Corporal",
      "Pneu",
      "Rolo de Abdominal",
      "SkiErg",
      "Smith Machine",
      "Trap Bar",
      "Trenó",
      "Upper Body Ergometer"
    ],
    targets: [
      "Abdominais",
      "Abdutores",
      "Adutores",
      "Antebraços",
      "Bíceps",
      "Coluna Vertebral",
      "Deltoides",
      "Elevador Da Escápula",
      "Glúteos",
      "Isquiotibiais",
      "Latíssimos",
      "Panturrilhas",
      "Parte Superior Das Costas",
      "Peitorais",
      "Quadríceps",
      "Serrátil Anterior",
      "Sistema Cardiovascular",
      "Trapézio",
      "Tríceps"
    ],
  };

  useEffect(() => {
    getExercises();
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
      await checkExistingTraining(exerciciosData);
      setIsLoading(false);
    } catch (error) {
      console.error("Erro ao obter exercícios:", error);
      setIsLoading(false);
    }
  };

  const checkExistingTraining = async (exerciciosData) => {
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
                modo: modo || "repeticoes",
                nomeExercicio: nomeExercicio || "",
              });
            });
          }
        });

        const updatedExercises = exerciciosData.map((exercise) => ({
          ...exercise,
          ...selectedExercisesMap.get(exercise.id),
        }));

        const sortedExercises = [
          ...updatedExercises.filter((exercise) => exercise.isSelected),
          ...updatedExercises.filter((exercise) => !exercise.isSelected),
        ];

        setExercises(sortedExercises);
        setFilteredExercises(sortedExercises);
        setSelectedExercises([...selectedExercisesMap.values()]);
      } else {
        setExercises(exerciciosData);
        setFilteredExercises(exerciciosData);
      }
    } catch (error) {
      console.error("Erro ao verificar treinos existentes:", error);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    filterExercises(query, filters.bodyPart, filters.equipment, filters.target);
  };

  const filterExercises = (query, bodyPart, equipment, target) => {
    const filtered = exercises.filter(exercise =>
      (exercise.name && exercise.name.toLowerCase().includes(query.toLowerCase())) &&
      (bodyPart ? exercise.bodyPart === bodyPart : true) &&
      (equipment ? exercise.equipment === equipment : true) &&
      (target ? exercise.target === target : true)
    );
    setFilteredExercises(filtered);
  };

  const handleFilterChange = (type, value) => {
    const newFilters = { ...filters, [type]: value };
    setFilters(newFilters);
    filterExercises(searchQuery, newFilters.bodyPart, newFilters.equipment, newFilters.target);
  };

  const handleClearFilters = () => {
    setFilters({ bodyPart: '', equipment: '', target: '' });
    setSearchQuery('');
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
      setSelectedExercises([...selectedExercises, { ...exercise, isSelected: true, modo: 'repeticoes' }]);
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
            modo: exercise.modo || "repeticoes",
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
    <Provider>
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Pesquisar exercícios..."
            onChangeText={handleSearch}
            value={searchQuery}
            placeholderTextColor="#999"
          />
          <TouchableOpacity onPress={handleClearFilters} style={styles.clearButton}>
            <Ionicons name="close-circle" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.filterContainer}>
          <Menu
            visible={bodyPartMenuVisible}
            onDismiss={() => setBodyPartMenuVisible(false)}
            anchor={
              <TouchableOpacity onPress={() => setBodyPartMenuVisible(true)} style={styles.filterButton}>
                <Text style={styles.filterButtonText}>
                  Parte do Corpo {bodyPartMenuVisible ? <Ionicons name="chevron-up" size={10} color="#fff" /> : <Ionicons name="chevron-down" size={10} color="#fff" />}
                </Text>
              </TouchableOpacity>
            }
          >
            {filterOptions.bodyParts.map((item) => (
              <Menu.Item
                key={item}
                onPress={() => {
                  handleFilterChange("bodyPart", item);
                  setBodyPartMenuVisible(false);
                }}
                title={item}
              />
            ))}
          </Menu>
          <Menu
            visible={equipmentMenuVisible}
            onDismiss={() => setEquipmentMenuVisible(false)}
            anchor={
              <TouchableOpacity onPress={() => setEquipmentMenuVisible(true)} style={styles.filterButton}>
                <Text style={styles.filterButtonText}>
                  Equipamento {equipmentMenuVisible ? <Ionicons name="chevron-up" size={10} color="#fff" /> : <Ionicons name="chevron-down" size={10} color="#fff" />}
                </Text>
              </TouchableOpacity>
            }
          >
            {filterOptions.equipment.map((item) => (
              <Menu.Item
                key={item}
                onPress={() => {
                  handleFilterChange("equipment", item);
                  setEquipmentMenuVisible(false);
                }}
                title={item}
              />
            ))}
          </Menu>
          <Menu
            visible={targetMenuVisible}
            onDismiss={() => setTargetMenuVisible(false)}
            anchor={
              <TouchableOpacity onPress={() => setTargetMenuVisible(true)} style={styles.filterButton}>
                <Text style={styles.filterButtonText}>
                  Alvo {targetMenuVisible ? <Ionicons name="chevron-up" size={10} color="#fff" /> : <Ionicons name="chevron-down" size={10} color="#fff" />}
                </Text>
              </TouchableOpacity>
            }
          >
            {filterOptions.targets.map((item) => (
              <Menu.Item
                key={item}
                onPress={() => {
                  handleFilterChange("target", item);
                  setTargetMenuVisible(false);
                }}
                title={item}
              />
            ))}
          </Menu>
        </View>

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
      </View>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222222",
    paddingHorizontal: 10,
    paddingTop: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  searchInput: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    color: "#fff",
    flex: 1,
    marginRight: 10,
    backgroundColor: "#333",
  },
  clearButton: {
    backgroundColor: "#e74c3c",
    padding: 8,
    borderRadius: 20,
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  filterButton: {
    backgroundColor: "#2DCC70",
    padding: 8,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexGrow: 1,
    marginHorizontal: 5,
  },
  filterButtonText: {
    color: "#fff",
  },
  listContainer: {
    paddingBottom: 20,
  },
  exerciseCard: {
    flex: 1,
    margin: 5,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    backgroundColor: "#333",
    width: "48%",
  },
  exerciseImage: {
    width: "100%",
    height: 150,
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
  selectedIcon: {
    position: "absolute",
    top: 10,
    right: 10,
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
    backgroundColor: "#13753B",
    paddingVertical: 5,
    borderRadius: 5,
    marginBottom: 10,
  },
  toggleModeButtonText: {
    color: "#fff",
    textAlign: "center",
  },
  saveButton: {
    backgroundColor: "#2DCC70",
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
