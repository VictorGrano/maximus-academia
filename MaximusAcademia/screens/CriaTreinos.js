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
} from "react-native";
import { collection, query, getDocs, where } from "firebase/firestore";
import { db } from "../services/fireBaseConfig"; // Importe sua configuração do Firebase aqui

const CriarTreinosScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [usuarios, setUsuarios] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [treinosUsuarioSelecionado, setTreinosUsuarioSelecionado] = useState(
    []
  );
  const [selectedUser, setSelectedUser] = useState(null);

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

      const promises = usuariosData.map(async (usuario) => {
        const treinosQ = query(
          collection(db, "treinos"),
          where("uid", "==", usuario.uid)
        );
        const treinosSnapshot = await getDocs(treinosQ);
        const treinosData = treinosSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        usuario.treinos = treinosData;
      });

      await Promise.all(promises);

      const filteredUsuarios = usuariosData.filter((usuario) =>
        usuario.NomeCompleto.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setUsuarios(filteredUsuarios);
    } catch (error) {
      console.error("Erro ao obter usuários:", error);
    }
  };

  const adicionarTreino = () => {
    if (selectedUser) {
      const novoTreino = `Treino ${treinosUsuarioSelecionado.length + 1}`;
      setTreinosUsuarioSelecionado([
        ...treinosUsuarioSelecionado,
        { id: Date.now(), nomeTreino: novoTreino },
      ]);
    }
  };

  const removerTreino = (index) => {
    const novosTreinos = [...treinosUsuarioSelecionado];
    novosTreinos.splice(index, 1);
    setTreinosUsuarioSelecionado(novosTreinos);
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
                    setTreinosUsuarioSelecionado(item.treinos || []);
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
      {selectedUser && treinosUsuarioSelecionado.length > 0 && (
        <>
          {treinosUsuarioSelecionado
            .sort((a, b) => a.nomeTreino.localeCompare(b.nomeTreino))
            .map((treino, index) => (
              <View key={index} style={styles.card}>
                <Text style={styles.heading}>{treino.nomeTreino}</Text>
                <View style={styles.buttonsContainer}>
                  <TouchableOpacity
                    style={[styles.button, styles.moreButton]}
                    onPress={adicionarTreino}
                  >
                    <Text style={styles.text}>Mais</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.deleteButton]}
                    onPress={() => removerTreino(index)}
                  >
                    <Text style={styles.text}>Excluir</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          <TouchableOpacity
            style={[styles.button, styles.addTreinoButton]}
            onPress={adicionarTreino}
          >
            <Text style={styles.text}>Adicionar Treino</Text>
          </TouchableOpacity>
        </>
      )}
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
  moreButton: {
    backgroundColor: "#2ecc71",
  },
  deleteButton: {
    backgroundColor: "#ff3333",
  },
  addTreinoButton: {
    backgroundColor: "#3498db",
  },
  buttonsContainer: {
    flexDirection: "row",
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
});

export default CriarTreinosScreen;
