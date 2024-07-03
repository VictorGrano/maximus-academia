import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from "react-native";
import {
  collection,
  query,
  getDocs,
  addDoc,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../services/fireBaseConfig"; // Importe sua configuração do Firebase aqui

const GerenciarPlanosScreen = () => {
  const [planos, setPlanos] = useState([]);
  const [novoPlanoNome, setNovoPlanoNome] = useState("");
  const [novoPlanoPreco, setNovoPlanoPreco] = useState("");
  const [novoPlanoLink, setNovoPlanoLink] = useState("");
  const [novoPlanoBeneficios, setNovoPlanoBeneficios] = useState("");
  const [mostrarinputs, setInputs] = useState(false);
  const [editingPlano, setEditingPlano] = useState(null);

  useEffect(() => {
    fetchPlanos();
  }, []);

  const fetchPlanos = async () => {
    try {
      const planosQ = query(collection(db, "planos"));
      const planosSnapshot = await getDocs(planosQ);
      const planosData = planosSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPlanos(planosData);
    } catch (error) {
      console.error("Erro ao obter planos:", error);
    }
  };

  const adicionarPlano = async () => {
    try {
      if (novoPlanoNome.trim() === "" || novoPlanoPreco.trim() === "") {
        Alert.alert("Erro", "Por favor, preencha todos os campos.");
        return;
      }

      const novoPlano = {
        nome: novoPlanoNome,
        preço: parseFloat(novoPlanoPreco),
        beneficios: novoPlanoBeneficios.trim(),
        link: novoPlanoLink.trim(),
      };

      await addDoc(collection(db, "planos"), novoPlano);
      fetchPlanos();
      setNovoPlanoNome("");
      setNovoPlanoPreco("");
      setNovoPlanoLink("");
      setNovoPlanoBeneficios("");
      Alert.alert("Sucesso", "Plano adicionado com sucesso!");
    } catch (error) {
      console.error("Erro ao adicionar plano:", error);
      Alert.alert(
        "Erro",
        "Erro ao adicionar plano. Por favor, tente novamente mais tarde."
      );
    }
  };

  const deletarPlano = async (id, nome) => {
    try {
      Alert.alert(
        "Confirmação",
        `Tem certeza de que deseja excluir o plano "${nome}"?`,
        [
          {
            text: "Cancelar",
            style: "cancel",
          },
          {
            text: "Confirmar",
            onPress: async () => {
              await deleteDoc(doc(db, "planos", id));
              fetchPlanos();
              Alert.alert("Sucesso", "Plano excluído com sucesso!");
            },
          },
        ],
        { cancelable: false }
      );
    } catch (error) {
      console.error("Erro ao excluir plano:", error);
      Alert.alert(
        "Erro",
        "Erro ao excluir plano. Por favor, tente novamente mais tarde."
      );
    }
  };

  const editarPlano = async (plano) => {
    try {
      await updateDoc(doc(db, "planos", plano.id), {
        nome: plano.nome,
        preço: parseFloat(plano.preço),
        beneficios: plano.beneficios.trim(),
        link: plano.link.trim(),
      });
      fetchPlanos();
      setEditingPlano(null);
      Alert.alert("Sucesso", "Plano editado com sucesso!");
    } catch (error) {
      console.error("Erro ao editar plano:", error);
      Alert.alert(
        "Erro",
        "Erro ao editar plano. Por favor, tente novamente mais tarde."
      );
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        {planos.map((plano, index) => (
          <View key={index} style={styles.planoContainer}>
            {editingPlano === index ? (
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={plano.nome}
                  onChangeText={(text) =>
                    setPlanos([
                      ...planos.slice(0, index),
                      { ...plano, nome: text },
                      ...planos.slice(index + 1),
                    ])
                  }
                  placeholder="Nome do Plano"
                  placeholderTextColor="#666"
                />
                <TextInput
                  style={styles.input}
                  value={plano.preço.toString()}
                  onChangeText={(text) =>
                    setPlanos([
                      ...planos.slice(0, index),
                      { ...plano, preço: text },
                      ...planos.slice(index + 1),
                    ])
                  }
                  placeholder="Preço do Plano (em R$)"
                  placeholderTextColor="#666"
                  keyboardType="numeric"
                />
                <TextInput
                  style={styles.input}
                  value={plano.beneficios}
                  onChangeText={(text) =>
                    setPlanos([
                      ...planos.slice(0, index),
                      { ...plano, beneficios: text },
                      ...planos.slice(index + 1),
                    ])
                  }
                  placeholder="Benefícios"
                  placeholderTextColor="#666"
                />
                <TextInput
                  style={styles.input}
                  value={plano.link}
                  onChangeText={(text) =>
                    setPlanos([
                      ...planos.slice(0, index),
                      { ...plano, link: text },
                      ...planos.slice(index + 1),
                    ])
                  }
                  placeholder="Link"
                  placeholderTextColor="#666"
                />
                <TouchableOpacity
                  style={styles.salvarButton}
                  onPress={() => editarPlano(plano)}
                >
                  <Text style={styles.buttonText}>Salvar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.cancelarButton}
                  onPress={() => setEditingPlano(null)}
                >
                  <Text style={styles.buttonText}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View>
                <Text style={styles.planoNome}>{plano.nome}</Text>
                <Text style={styles.planoPreco}>Preço: R$ {plano.preço}</Text>
                <Text style={styles.planoPreco}>
                  Benefícios: {plano.beneficios}
                </Text>
                <Text style={styles.planoPreco}>Link: {plano.link}</Text>
                <TouchableOpacity
                  onPress={() => setEditingPlano(index)}
                  style={styles.editarButton}
                >
                  <Text style={styles.buttonText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => deletarPlano(plano.id, plano.nome)}
                  style={styles.deletarButton}
                >
                  <Text style={styles.buttonText}>Deletar</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
      <View style={styles.inputContainer}>
        {mostrarinputs && (
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={novoPlanoNome}
              onChangeText={setNovoPlanoNome}
              placeholder="Nome do Plano"
              placeholderTextColor="#666"
            />
            <TextInput
              style={styles.input}
              value={novoPlanoPreco}
              onChangeText={setNovoPlanoPreco}
              placeholder="Preço do Plano (em R$)"
              placeholderTextColor="#666"
              keyboardType="numeric"
            />
            <TextInput
              style={styles.input}
              value={novoPlanoBeneficios}
              onChangeText={setNovoPlanoBeneficios}
              placeholder="Benefícios"
              placeholderTextColor="#666"
            />
            <TextInput
              style={styles.input}
              value={novoPlanoLink}
              onChangeText={setNovoPlanoLink}
              placeholder="Link"
              placeholderTextColor="#666"
            />
            <TouchableOpacity
              style={styles.adicionarButton}
              onPress={adicionarPlano}
            >
              <Text style={styles.buttonText}>Adicionar Plano</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelarContainer}
            onPress={() => setInputs(false)}>
            <Text style={styles.cancelarText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        )}
        {!mostrarinputs && (
        <TouchableOpacity onPress={() => setInputs(true)}
        style={styles.adicionarButton}>
          <Text style={styles.buttonText}>Adicionar Plano</Text>
        </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#fff",
  },
  scrollContainer: {
    flex: 1,
  },
  planoContainer: {
    marginBottom: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    backgroundColor: "#333",
  },
  planoNome: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#fff",
  },
  planoPreco: {
    fontSize: 16,
    marginBottom: 10,
    color: "#fff",
  },
  editarButton: {
    backgroundColor: "#2DCC70",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  deletarButton: {
    backgroundColor: "#ff3333",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  inputContainer: {
    marginTop: 20,
  },
  input: {
    backgroundColor: "#f2f2f2",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    color: "#000",
  },
  adicionarButton: {
    backgroundColor: "#2DCC70",
    borderRadius: 5,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  salvarButton: {
    backgroundColor: "#2DCC70",
    borderRadius: 5,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  cancelButton: {
    backgroundColor: "#ff3333",
    borderRadius: 5,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
  cancelarText: {
    color: "red",
    fontSize: 16,
  },
  cancelarContainer: {
    fontSize: 16,
    alignItems: 'center',
  },
});

export default GerenciarPlanosScreen;
