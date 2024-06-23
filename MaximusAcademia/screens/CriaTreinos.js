import React, { useState, useEffect } from "react";
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
  StyleSheet,
  Image,
  Alert,
} from "react-native";
import { collection, query, getDocs, where, deleteDoc, doc, addDoc, updateDoc } from "firebase/firestore";
import { db } from "../services/fireBaseConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

const CriarTreinosScreen = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [usuarios, setUsuarios] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [treinosUsuarioSelecionado, setTreinosUsuarioSelecionado] = useState([]);
  const [newTrainingName, setNewTrainingName] = useState("");
  const [editingTrainingId, setEditingTrainingId] = useState(null);

  useEffect(() => {
    fetchUsuarios();
  }, [searchTerm]);

  const fetchUsuarios = async () => {
    try {
      const usuariosQ = query(collection(db, "usuarios"));
      const usuariosSnapshot = await getDocs(usuariosQ);
      const usuariosData = usuariosSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const filteredUsuarios = usuariosData.filter((usuario) =>
        usuario.NomeCompleto.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setUsuarios(filteredUsuarios);
    } catch (error) {
      console.error("Erro ao obter usuários:", error);
    }
  };

  const adicionarTreino = async () => {
    if (selectedUser && newTrainingName.trim() !== "") {
      const novoTreino = {
        uid: selectedUser.uid,
        nomeTreino: newTrainingName.trim(),
        exercicios: [],
      };

      try {
        const docRef = await addDoc(collection(db, "treinos"), novoTreino);
        setTreinosUsuarioSelecionado([
          ...treinosUsuarioSelecionado,
          { ...novoTreino, id: docRef.id },
        ]);
        setNewTrainingName("");
        Alert.alert("Sucesso", "Treino adicionado com sucesso.");
      } catch (error) {
        console.error("Erro ao adicionar treino:", error);
        Alert.alert("Erro", "Não foi possível adicionar o treino.");
      }
    } else {
      Alert.alert("Erro", "O nome do treino não pode estar vazio.");
    }
  };

  const navigateToAddExercises = (training) => {
    AsyncStorage.getItem("userToken")
      .then((idPersonal) => {
        navigation.navigate("Adicionar Exercicio", {
          uidUsuario: selectedUser.uid,
          nomeTreino: training.nomeTreino,
          idPersonal: idPersonal,
        });
      })
      .catch((error) => {
        console.error("Erro ao recuperar o ID do personal:", error);
      });
  };

  const fetchTreinos = async () => {
    try {
      if (selectedUser) {
        const treinosQ = query(
          collection(db, "treinos"),
          where("uid", "==", selectedUser.uid)
        );
        const treinosSnapshot = await getDocs(treinosQ);
        const treinosData = treinosSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTreinosUsuarioSelecionado(treinosData);
      }
    } catch (error) {
      console.error("Erro ao obter treinos:", error);
    }
  };

  useEffect(() => {
    fetchTreinos();
  }, [selectedUser]);

  const excluirTreino = async (treinoId) => {
    try {
      await deleteDoc(doc(db, "treinos", treinoId));
      setTreinosUsuarioSelecionado((prevTreinos) =>
        prevTreinos.filter((treino) => treino.id !== treinoId)
      );
      Alert.alert("Sucesso", "Treino excluído com sucesso.");
    } catch (error) {
      console.error("Erro ao excluir treino:", error);
      Alert.alert("Erro", "Não foi possível excluir o treino.");
    }
  };

  const iniciarEdicaoNomeTreino = (treinoId) => {
    setEditingTrainingId(treinoId);
    const treino = treinosUsuarioSelecionado.find((treino) => treino.id === treinoId);
    if (treino) {
      setNewTrainingName(treino.nomeTreino);
    }
  };

  const salvarNomeTreino = async (treinoId) => {
    if (newTrainingName.trim() === "") {
      Alert.alert("Erro", "O nome do treino não pode estar vazio.");
      return;
    }

    try {
      const treinoDocRef = doc(db, "treinos", treinoId);
      await updateDoc(treinoDocRef, { nomeTreino: newTrainingName.trim() });
      setTreinosUsuarioSelecionado((prevTreinos) =>
        prevTreinos.map((treino) =>
          treino.id === treinoId ? { ...treino, nomeTreino: newTrainingName.trim() } : treino
        )
      );
      setEditingTrainingId(null);
      setNewTrainingName("");
      Alert.alert("Sucesso", "Nome do treino atualizado com sucesso.");
    } catch (error) {
      console.error("Erro ao atualizar nome do treino:", error);
      Alert.alert("Erro", "Não foi possível atualizar o nome do treino.");
    }
  };

  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Selecione a Pessoa</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar..."
              onChangeText={setSearchTerm}
              value={searchTerm}
            />
            <FlatList
              data={usuarios}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.userItem}
                  onPress={() => {
                    setSelectedUser(item);
                    setModalVisible(false);
                  }}
                >
                  <View style={styles.userItemContent}>
                    {item.imagem_perfil ? (
                      <Image
                        style={styles.userImage}
                        source={{ uri: item.imagem_perfil }}
                      />
                    ) : (
                      <View style={styles.emptyImage} />
                    )}
                    <Text style={styles.userText}>{item.NomeCompleto}</Text>
                  </View>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.flatListContent}
            />
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={styles.card}>
        <Text style={styles.heading}>Pessoa</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setModalVisible(true)}
        >
          {selectedUser && selectedUser.imagem_perfil && (
            <Image
              style={styles.userImage}
              source={{ uri: selectedUser.imagem_perfil }}
            />
          )}
          <Text
            style={[
              styles.text,
              {
                marginLeft: selectedUser && selectedUser.imagem_perfil ? 10 : 0,
              },
            ]}
          >
            {selectedUser ? selectedUser.NomeCompleto : "Selecione a pessoa"}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.treinosContainer}>
        {selectedUser && (
          <>
            {treinosUsuarioSelecionado.map((treino, index) => (
              <View key={index} style={styles.card}>
                {editingTrainingId === treino.id ? (
                  <View style={styles.editingContainer}>
                    <TextInput
                      style={styles.inputNomeTreino}
                      placeholder="Nome do treino"
                      value={newTrainingName}
                      onChangeText={setNewTrainingName}
                    />
                    <TouchableOpacity
                      style={[styles.button, styles.saveButton]}
                      onPress={() => salvarNomeTreino(treino.id)}
                    >
                      <Text style={styles.text}>Salvar</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <>
                    <View style={styles.trainingNameContainer}>
                      <Text style={styles.heading}>{treino.nomeTreino}</Text>
                      <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => iniciarEdicaoNomeTreino(treino.id)}
                      >
                        <Ionicons name="pencil" size={20} color="#fff" />
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                      style={[styles.button, styles.addExerciseButton]}
                      onPress={() => navigateToAddExercises(treino)}
                    >
                      <Text style={styles.text}>Editar Exercícios</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.button, styles.deleteButton]}
                      onPress={() => excluirTreino(treino.id)}
                    >
                      <Text style={styles.text}>Excluir Treino</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            ))}
            <View style={styles.card}>
              <TextInput
                style={styles.inputNomeTreino}
                placeholder="Nome do treino"
                value={newTrainingName}
                onChangeText={setNewTrainingName}
              />
              <TouchableOpacity
                style={[styles.button, styles.addTreinoButton]}
                onPress={adicionarTreino}
              >
                <Text style={styles.text}>Adicionar Treino</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#222222",
  },
  card: {
    marginBottom: 20,
    backgroundColor: "#444444",
    borderRadius: 10,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "white",
  },
  text: {
    fontSize: 16,
    color: "white",
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    width: "100%",
    height: 50,
    borderRadius: 10,
    marginBottom: 10,
  },
  addExerciseButton: {
    backgroundColor: "#3498db",
  },
  addTreinoButton: {
    backgroundColor: "#2ecc71",
  },
  deleteButton: {
    backgroundColor: "#e74c3c",
  },
  saveButton: {
    backgroundColor: "#2ecc71",
  },
  editButton: {
    marginLeft: 10,
  },
  treinosContainer: {
    flex: 1,
  },
  inputNomeTreino: {
    backgroundColor: "#555",
    color: "white",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "#333",
    borderRadius: 10,
    padding: 20,
    width: "80%",
    maxHeight: "80%",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "white",
  },
  searchInput: {
    backgroundColor: "#444",
    color: "white",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  userItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#555",
  },
  userItemContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  userImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  emptyImage: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  userText: {
    color: "white",
  },
  cancelButton: {
    backgroundColor: "#ff3333",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  flatListContent: {
    flexGrow: 1,
  },
  editingContainer: {
    flexDirection: "column",
  },
  trainingNameContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  buttonText: {
    color: "white",
  },
});

export default CriarTreinosScreen;
