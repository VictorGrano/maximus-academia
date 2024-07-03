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
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/fireBaseConfig";
import { useNavigation } from "@react-navigation/native";
import { Button, Provider, Menu } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import LoadingScreen from "./Loading";

const ExerciseSearchScreen = () => {
  const [exercises, setExercises] = useState([]);
  const [filteredExercises, setFilteredExercises] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    bodyPart: "",
    equipment: "",
    target: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [bodyPartMenuVisible, setBodyPartMenuVisible] = useState(false);
  const [equipmentMenuVisible, setEquipmentMenuVisible] = useState(false);
  const [targetMenuVisible, setTargetMenuVisible] = useState(false);
  const navigation = useNavigation();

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
    try {
      setIsLoading(true);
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

  const handleSearch = (query) => {
    setSearchQuery(query);
    filterExercises(query, filters.bodyPart, filters.equipment, filters.target);
  };

  const filterExercises = (query, bodyPart, equipment, target) => {
    const filtered = exercises.filter(
      (exercise) =>
        exercise.name &&
        exercise.name.toLowerCase().includes(query.toLowerCase()) &&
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
    setSearchQuery("");
    setFilters({
      bodyPart: "",
      equipment: "",
      target: "",
    });
    setFilteredExercises(exercises);
  };

  const handleExercisePress = (exercise) => {
    navigation.navigate("Detalhe Exercicio", { exercise });
  };

  const renderExerciseItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => handleExercisePress(item)}
      style={styles.exerciseCard}
    >
      <Image source={{ uri: item.gifUrl }} style={styles.exerciseImage} />
      <Text style={styles.exerciseName}>{item.name}</Text>
      <Text style={styles.exerciseMuscle}>{item.bodyPart}</Text>
    </TouchableOpacity>
  );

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
            placeholderTextColor="#999"
            onChangeText={handleSearch}
            value={searchQuery}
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
          renderItem={renderExerciseItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          numColumns={2}
        />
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
    padding: 10,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexGrow: 1,
    marginHorizontal: 5,
  },
  filterButtonText: {
    color: "#fff",
    textAlign: 'center',
    margin: 2, // Centraliza o texto horizontalmente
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
});

export default ExerciseSearchScreen;
