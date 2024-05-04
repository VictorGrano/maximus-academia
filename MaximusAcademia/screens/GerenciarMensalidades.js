import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Linking,
  TextInput,
  StyleSheet,
  Modal,
  TouchableHighlight,
} from "react-native";
import {
  collection,
  query,
  getDocs,
  doc,
  updateDoc,
  where,
  getDoc,
  Timestamp,
  addDoc,
} from "firebase/firestore";
import { db } from "../services/fireBaseConfig"; // Importe sua configuração do Firebase aqui

const GerenciarMensalidadesScreen = () => {
  const [mensalidades, setMensalidades] = useState([]);
  const [filteredMensalidades, setFilteredMensalidades] = useState([]);
  const [filtroSelecionado, setFiltroSelecionado] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedMensalidade, setSelectedMensalidade] = useState(null);
  const [planos, setPlanos] = useState([]);
  const [usuariosSemMensalidades, setUsuariosSemMensalidades] = useState([]);

  useEffect(() => {
    fetchMensalidades();
    fetchPlanos();
  }, []);

  useEffect(() => {
    if (filtroSelecionado === "Sem Mensalidade") {
      buscarUsuariosSemMensalidades();
    }
  }, [filtroSelecionado]);

  const fetchMensalidades = async () => {
    try {
      const mensalidadesQ = query(collection(db, "mensalidades"));
      const mensalidadesSnapshot = await getDocs(mensalidadesQ);
      const mensalidadesData = await Promise.all(
        mensalidadesSnapshot.docs.map(async (doc) => {
          const data = doc.data();
          const valor = await ValorPlano(data.plano);
          return { id: doc.id, ...data, valor: valor };
        })
      );
      setMensalidades(mensalidadesData);
    } catch (error) {
      console.error("Erro ao obter mensalidades:", error);
    }
  };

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

  const ValorPlano = async (planoNome) => {
    try {
      const planoQ = query(
        collection(db, "planos"),
        where("nome", "==", planoNome)
      );
      const planoSnapshot = await getDocs(planoQ);
      if (!planoSnapshot.empty) {
        return planoSnapshot.docs[0].data().preço;
      } else {
        console.error("Plano não encontrado:", planoNome);
        return null;
      }
    } catch (error) {
      console.error("Erro ao obter valor do plano:", error);
      return null;
    }
  };

  const filtrarMensalidades = async (status) => {
    try {
      setFiltroSelecionado(status);
      let mensalidadesFiltradas = [];
      if (status === "Todos") {
        mensalidadesFiltradas = mensalidades;
      } else {
        mensalidadesFiltradas = mensalidades.filter(
          (mensalidade) => mensalidade.status === status
        );
      }
      setFilteredMensalidades(mensalidadesFiltradas);
    } catch (error) {
      console.error("Erro ao filtrar mensalidades:", error);
    }
  };

  const buscarMensalidades = () => {
    const term = searchTerm.toLowerCase();
    let mensalidadesFiltradas = [...mensalidades]; // Copia todas as mensalidades
    if (filtroSelecionado === "Sem Mensalidade") {
      // Adiciona usuários sem mensalidades aos resultados filtrados
      mensalidadesFiltradas = [
        ...mensalidadesFiltradas,
        ...usuariosSemMensalidades.map((usuario) => ({
          id: usuario.id,
          nome: usuario.NomeCompleto,
          plano: "Sem Mensalidade",
          valor: "N/A",
          status: "N/A",
          comprovante: "",
        })),
      ];
    }
    // Filtra as mensalidades com base no termo de busca
    mensalidadesFiltradas = mensalidadesFiltradas.filter(
      (mensalidade) =>
        mensalidade.nome.toLowerCase().includes(term) ||
        mensalidade.plano.toLowerCase().includes(term) ||
        mensalidade.status.toLowerCase().includes(term)
    );
    setFilteredMensalidades(mensalidadesFiltradas);
  };

  // Dentro do componente FlatList principal
  <FlatList
    data={filteredMensalidades}
    renderItem={renderMensalidadeItem}
    keyExtractor={(item) => item.id}
    contentContainerStyle={styles.listContainer}
  />;

  const definirComoPago = async (id) => {
    try {
      const mensalidadeRef = doc(db, "mensalidades", id);
      const mensalidadeSnapshot = await getDoc(mensalidadeRef);
      if (mensalidadeSnapshot.exists()) {
        const mensalidadeData = mensalidadeSnapshot.data();
        if (
          mensalidadeData &&
          mensalidadeData.vencimento &&
          mensalidadeData.prazoLimite
        ) {
          const dataVencimento = new Date(
            mensalidadeData.vencimento.seconds * 1000 +
              mensalidadeData.vencimento.nanoseconds / 1000000
          );
          const prazoLimite = new Date(
            mensalidadeData.prazoLimite.seconds * 1000 +
              mensalidadeData.prazoLimite.nanoseconds / 1000000
          );
          dataVencimento.setMonth(dataVencimento.getMonth() + 1);
          prazoLimite.setMonth(prazoLimite.getMonth() + 1);
          await updateDoc(mensalidadeRef, {
            status: "Pago",
            vencimento: dataVencimento,
            prazoLimite: prazoLimite,
          });
          fetchMensalidades();
        } else {
          console.error("Dados da mensalidade incompletos:", mensalidadeData);
        }
      } else {
        console.error("Mensalidade não encontrada:", id);
      }
    } catch (error) {
      console.error("Erro ao definir como pago:", error);
    }
  };

  const editarPlano = (mensalidade) => {
    setSelectedMensalidade(mensalidade);
    setModalVisible(true);
  };

  const selectPlano = async (planoId) => {
    try {
      const selectedPlano = planos.find((plano) => plano.id === planoId);
      if (selectedPlano) {
        await updateDoc(doc(db, "mensalidades", selectedMensalidade.id), {
          plano: selectedPlano.nome,
        });
        fetchMensalidades();
        setModalVisible(false);
      } else {
        console.error("Plano não encontrado:", planoId);
      }
    } catch (error) {
      console.error("Erro ao selecionar plano:", error);
    }
  };

  const buscarUsuariosSemMensalidades = async () => {
    try {
      const usuariosQ = query(collection(db, "usuarios"));
      const usuariosSnapshot = await getDocs(usuariosQ);
      const usuariosData = usuariosSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      const usuariosSemMensalidades = usuariosData.filter(
        (usuario) =>
          !mensalidades.some((mensalidade) => mensalidade.uid === usuario.id)
      );
      setUsuariosSemMensalidades(usuariosSemMensalidades);
    } catch (error) {
      console.error("Erro ao buscar usuários sem mensalidades:", error);
    }
  };

  const adicionarMensalidade = async (usuarionome, usuarioId) => {
    try {
      // Obter a data atual
      const dataAtual = new Date();
      // Definir a data de vencimento para o mesmo dia do próximo mês
      const dataVencimento = new Date(dataAtual);
      dataVencimento.setMonth(dataVencimento.getMonth() + 1);
      // Definir o prazo limite para 7 dias após a data de vencimento
      const prazoLimite = new Date(dataVencimento);
      prazoLimite.setDate(prazoLimite.getDate() + 7);
      // Construir o objeto de mensalidade
      const novaMensalidade = {
        comprovante: "", // Aqui você pode definir o link do comprovante se houver
        nome: usuarionome, // Defina o nome do usuário aqui
        plano: "Normal", // Defina o plano como 'Normal'
        prazoLimite: Timestamp.fromDate(prazoLimite), // Converter a data de prazoLimite para Timestamp
        status: "Pago", // Definir o status como 'Pago'
        uid: usuarioId, // Definir o UID do usuário
        vencimento: Timestamp.fromDate(dataVencimento), // Converter a data de vencimento para Timestamp
      };
      // Adicionar a nova mensalidade ao Firestore
      await addDoc(collection(db, "mensalidades"), novaMensalidade);
      console.log("Mensalidade adicionada com sucesso!");
      // Recarregar as mensalidades após adicionar uma nova
      fetchMensalidades();
    } catch (error) {
      console.error("Erro ao adicionar mensalidade:", error);
    }
  };

  // Função para limpar o estado filteredMensalidades
  const limparFiltro = () => {
    setFilteredMensalidades([]);
  };

  const renderMensalidadeItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>Usuário: {item.nome}</Text>
      <Text style={styles.itemText}>Plano: {item.plano}</Text>
      <Text style={styles.itemText}>Valor: {item.valor}</Text>
      <Text style={styles.itemText}>Status: {item.status}</Text>
      {item.comprovante && (
        <TouchableOpacity
          onPress={() => handleVisualizarComprovante(item.comprovante)}
        >
          <Text style={styles.linkText}>Visualizar Comprovante</Text>
        </TouchableOpacity>
      )}
      {(item.status === "Aguardando Aprovação" ||
        item.status === "Aguardando Comprovante" ||
        item.status === "Não Pago") && (
        <TouchableOpacity
          onPress={() => definirComoPago(item.id)}
          style={styles.definirComoPagoButton}
        >
          <Text style={styles.buttonText}>Definir como Pago</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity onPress={() => editarPlano(item)}>
        <Text style={styles.editarPlanoButton}>Editar Plano</Text>
      </TouchableOpacity>
    </View>
  );

  const handleVisualizarComprovante = (comprovanteLink) => {
    Linking.openURL(comprovanteLink);
  };

  return (
    <View style={styles.container}>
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
            <Text style={styles.modalTitle}>Escolha um Plano</Text>
            <ScrollView>
              {planos.map((plano) => (
                <TouchableHighlight
                  key={plano.id}
                  onPress={() => selectPlano(plano.id)}
                >
                  <View style={styles.planoItem}>
                    <Text style={styles.planoText}>
                      {plano.nome} - {plano.preço}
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
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              filtroSelecionado === "Todos" && styles.filterButtonSelected,
            ]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Todos"
              filtrarMensalidades("Todos");
            }}
          >
            <Text style={styles.buttonText}>Todos</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.filterButton,
              filtroSelecionado === "Aguardando Aprovação" &&
                styles.filterButtonSelected,
            ]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Aguardando Aprovação"
              filtrarMensalidades("Aguardando Aprovação");
            }}
          >
            <Text style={styles.buttonText}>Aguardando Aprovação</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              filtroSelecionado === "Aguardando Comprovante" &&
                styles.filterButtonSelected,
            ]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Aguardando Comprovante"
              filtrarMensalidades("Aguardando Comprovante");
            }}
          >
            <Text style={styles.buttonText}>Aguardando Comprovante</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              filtroSelecionado === "Pago" && styles.filterButtonSelected,
            ]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Pago"
              filtrarMensalidades("Pago");
            }}
          >
            <Text style={styles.buttonText}>Pagos</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              filtroSelecionado === "Não Pago" && styles.filterButtonSelected,
            ]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Não Pago"
              filtrarMensalidades("Não Pago");
            }}
          >
            <Text style={styles.buttonText}>Não Pagos</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              filtroSelecionado === "Sem Mensalidade" &&
                styles.filterButtonSelected,
            ]}
            onPress={() => {
              limparFiltro();
              setFiltroSelecionado("Sem Mensalidade");
              buscarUsuariosSemMensalidades();
            }}
          >
            <Text style={styles.buttonText}>Sem Mensalidade</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Buscar..."
          onChangeText={setSearchTerm}
          value={searchTerm}
          onSubmitEditing={buscarMensalidades}
        />
        <TouchableOpacity
          style={styles.searchButton}
          onPress={buscarMensalidades}
        >
          <Text style={styles.buttonText}>Buscar</Text>
        </TouchableOpacity>
      </View>
      {filtroSelecionado === "Sem Mensalidade" &&
        usuariosSemMensalidades.length > 0 && (
          <FlatList
            data={usuariosSemMensalidades}
            renderItem={({ item }) => (
              <View style={styles.itemContainer}>
                <Text style={styles.itemText}>
                  Usuário: {item.NomeCompleto}
                </Text>
                <TouchableOpacity
                  onPress={() =>
                    adicionarMensalidade(item.NomeCompleto, item.uid)
                  }
                >
                  <Text style={styles.adicionarMensalidadeButton}>
                    Adicionar Mensalidade
                  </Text>
                </TouchableOpacity>
              </View>
            )}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
          />
        )}
      <FlatList
        data={filteredMensalidades}
        renderItem={renderMensalidadeItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222222",
    padding: 20,
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterButton: {
    backgroundColor: "#2ecc71",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  filterButtonSelected: {
    backgroundColor: "#27ae60",
  },
  buttonText: {
    color: "#fff",
  },
  searchContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: "#333333",
    color: "#fff",
    borderRadius: 5,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  searchButton: {
    backgroundColor: "#2ecc71",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  definirComoPagoButton: {
    backgroundColor: "#2ecc71",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  editarPlanoButton: {
    backgroundColor: "#3498db",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    textAlign: "center", // Centraliza o texto do botão
    color: "#fff", // Cor do texto do botão
  },
  listContainer: {
    paddingTop: 10,
    marginTop: 0,
  },
  itemContainer: {
    backgroundColor: "#333333",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  itemText: {
    color: "#fff",
    marginBottom: 5,
  },
  linkText: {
    color: "#2ecc71",
    fontSize: 16,
    textDecorationLine: "underline",
    marginBottom: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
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
    color: "#fff",
    marginBottom: 10,
  },
  planoItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#555",
  },
  planoText: {
    color: "#fff",
  },
  cancelButton: {
    backgroundColor: "#ff3333",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  adicionarMensalidadeButton: {
    backgroundColor: "#2ecc71",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
});

export default GerenciarMensalidadesScreen;
