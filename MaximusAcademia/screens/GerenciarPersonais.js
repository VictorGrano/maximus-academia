import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  Image,
  Modal,
  TextInput,
  ScrollView, 
  TouchableHighlight
} from "react-native";
import {
  collection,
  query,
  getDocs,
  doc,
  deleteDoc,
  addDoc,
  where,
  getDoc,
} from "firebase/firestore";
import { db } from "../services/fireBaseConfig";

const GerenciarPersonaisScreen = () => {
  const [personais, setPersonais] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [novoPersonalNome, setNovoPersonalNome] = useState("");
  const [novoPersonalUID, setNovoPersonalUID] = useState("");
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    fetchPersonais();
  }, []);

  useEffect(() => {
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
      const usuariosData = qSnapshot.docs.map((doc) => doc.data());
      usuariosData.sort((a, b) => a.NomeCompleto.localeCompare(b.NomeCompleto));
      setUsuarios(usuariosData);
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
      const selectedUser = usuarios.find(user => user.uid === uid);
      const novoPersonal = {
        NomePersonal: NomeCompleto,
        id_personal: uid
      };
      if (selectedUser) {
        await addDoc(collection(db, 'personal'), novoPersonal); // Não especificamos o ID do documento aqui
        setModalVisible(false);
        fetchPersonais();
        Alert.alert(
          "Sucesso!",
          `${novoPersonal.NomePersonal} foi adicionado com sucesso aos personais!`,
          [
            {
              text: "Ok",
            },
          ],
          { cancelable: false }
        );
      } else {
        console.error('Usuário não encontrado.');
      }
    } catch (error) {
      console.error('Erro ao selecionar usuário:', error);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={personais}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.personalContainer}>
            <View style={styles.profileContainer}>
              {item.fotoPerfil && (
                <Image
                  source={{ uri: item.fotoPerfil }}
                  style={styles.profileImage}
                />
              )}
              <Text style={styles.personalName}>{item.nome}</Text>
            </View>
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
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Escolha um Usuário</Text>
            <ScrollView>
              {usuarios.map((usuario) => (
                <TouchableHighlight
                  key={usuario.id}
                  onPress={() => selectUser(usuario.uid, usuario.NomeCompleto)}
                >
                  <View style={styles.userItem}>
                    <Text style={styles.userText}>
                      {usuario.NomeCompleto}
                    </Text>
                  </View>
                </TouchableHighlight>
              ))}
            </ScrollView>
            <TouchableOpacity
              onPress={() => setModalVisible(!modalVisible)}
              style={styles.cancelButton}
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
    color: '#fff',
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
    marginRight: 20,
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
    backgroundColor: "#2ecc71",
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 20,
    width: '80%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  modalButton: {
    backgroundColor: "#2ecc71",
    borderRadius: 5,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  modalButtonText: {
    color: "#fff",
    fontSize: 16,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  userItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#555',
  },
  userText: {
    color: '#fff',
  },
});

export default GerenciarPersonaisScreen;
