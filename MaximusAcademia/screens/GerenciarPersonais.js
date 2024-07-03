import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
  StyleSheet,
  Image,
  Alert,
} from "react-native";
import {
  collection,
  query,
  getDocs,
  doc,
  deleteDoc,
  addDoc,
  where,
} from "firebase/firestore";
import { db } from "../services/fireBaseConfig";

const GerenciarPersonaisScreen = () => {
  const [personais, setPersonais] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [usuarios, setUsuarios] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchPersonais();
    fetchUsuarios();
  }, []);

  const fetchPersonais = async () => {
    try {
      const q = query(collection(db, "personal"));
      const qSnapshot = await getDocs(q);
      let personaisData = [];
      for (const docRef of qSnapshot.docs) {
        const personalData = docRef.data();
        const usuarioDocRef = query(
          collection(db, "usuarios"),
          where("uid", "==", personalData?.id_personal)
        );
        const usuarioDocSnapshot = await getDocs(usuarioDocRef);
        const usuarioData =
          usuarioDocSnapshot.docs.length > 0
            ? usuarioDocSnapshot.docs[0].data()
            : null;
        const personalInfo = {
          id: docRef.id,
          nome: personalData?.NomePersonal ?? "N/A",
          fotoPerfil: usuarioData?.imagem_perfil ?? null,
        };
        personaisData.push(personalInfo);
      }
      // Ordenar personais em ordem alfabética pelo nome
      personaisData.sort((a, b) => a.nome.localeCompare(b.nome));
      setPersonais(personaisData);
    } catch (error) {
      console.error("Erro ao buscar dados dos personais:", error);
    }
  };

  const fetchUsuarios = async () => {
    try {
      const q = query(collection(db, "usuarios"));
      const qSnapshot = await getDocs(q);
      const usuariosData = qSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const filteredUsuarios = usuariosData.filter((usuario) =>
        usuario.NomeCompleto.toLowerCase().includes(searchText.toLowerCase())
      );
      setUsuarios(filteredUsuarios);
    } catch (error) {
      console.error("Erro ao buscar dados dos usuários:", error);
    }
  };

  const handleDeletePersonal = async (id, nome) => {
    try {
      Alert.alert(
        "Confirmação",
        `Tem certeza de que deseja excluir o personal "${nome}"?`,
        [
          {
            text: "Cancelar",
            style: "cancel",
          },
          {
            text: "Confirmar",
            onPress: async () => {
              await deleteDoc(doc(db, "personal", id));
              fetchPersonais();
              Alert.alert("Sucesso", "Personal excluído com sucesso!");
            },
          },
        ],
        { cancelable: false }
      );
    } catch (error) {
      console.error("Erro ao excluir personal:", error);
      Alert.alert(
        "Erro",
        "Erro ao excluir personal. Por favor, tente novamente mais tarde."
      );
    }
  };

  const selectUser = async (uid, NomeCompleto) => {
    try {
      // Verificar se o usuário já é um personal
      const q = query(collection(db, "personal"), where("id_personal", "==", uid));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        Alert.alert("Erro", "Este usuário já está registrado como personal.");
        return;
      }

      const novoPersonal = {
        NomePersonal: NomeCompleto,
        id_personal: uid,
      };
      await addDoc(collection(db, "personal"), novoPersonal);
      setModalVisible(false);
      fetchPersonais();
      Alert.alert(
        "Sucesso!",
        `${novoPersonal.NomePersonal} foi adicionado com sucesso aos personais!`
      );
    } catch (error) {
      console.error("Erro ao selecionar usuário:", error);
      Alert.alert("Erro", "Erro ao adicionar o personal. Tente novamente mais tarde.");
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={personais}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.personalContainer}>
            {item.fotoPerfil && (
              <Image
                source={{ uri: item.fotoPerfil }}
                style={styles.profileImage}
              />
            )}
            <Text style={styles.personalName}>{item.nome}</Text>
            <TouchableOpacity
              onPress={() => handleDeletePersonal(item.id, item.nome)}
              style={styles.deleteButton}
            >
              <Text style={styles.deleteButtonText}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={styles.addButton}
      >
        <Text style={styles.addButtonText}>Adicionar Personal</Text>
      </TouchableOpacity>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Selecione o Usuário</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar..."
              onChangeText={setSearchText}
              value={searchText}
            />
            <FlatList
              data={usuarios}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.userItem}
                  onPress={() => {
                    setSelectedUser(item);
                    selectUser(item.uid, item.NomeCompleto);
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222222", // Tema escuro
    padding: 20,
  },
  buttonText: {
    color: "#fff",
  },
  cancelButton: {
    backgroundColor: "#ff3333",
    borderRadius: 5,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  personalContainer: {
    marginBottom: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    alignItems: "center",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  imagemLista: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  personalName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#fff", // Cor do texto
  },
  deleteButton: {
    backgroundColor: "#e74c3c",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 16,
  },
  addButton: {
    backgroundColor: "#2DCC70",
    borderRadius: 5,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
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
  flatListContent: {
    flexGrow: 1,
  },
});

export default GerenciarPersonaisScreen;
