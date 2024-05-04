<<<<<<< HEAD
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
=======
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity, Linking, TextInput, StyleSheet, Modal, TouchableHighlight } from 'react-native';
import { collection, query, getDocs, doc, updateDoc, where, getDoc, Timestamp, addDoc } from 'firebase/firestore';
import { db } from '../services/fireBaseConfig'; // Importe sua configuração do Firebase aqui
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335

const GerenciarMensalidadesScreen = () => {
  const [mensalidades, setMensalidades] = useState([]);
  const [filteredMensalidades, setFilteredMensalidades] = useState([]);
  const [filtroSelecionado, setFiltroSelecionado] = useState(null);
<<<<<<< HEAD
  const [searchTerm, setSearchTerm] = useState("");
=======
  const [searchTerm, setSearchTerm] = useState('');
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedMensalidade, setSelectedMensalidade] = useState(null);
  const [planos, setPlanos] = useState([]);
  const [usuariosSemMensalidades, setUsuariosSemMensalidades] = useState([]);

  useEffect(() => {
    fetchMensalidades();
    fetchPlanos();
  }, []);

  useEffect(() => {
<<<<<<< HEAD
    if (filtroSelecionado === "Sem Mensalidade") {
=======
    if (filtroSelecionado === 'Sem Mensalidade') {
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
      buscarUsuariosSemMensalidades();
    }
  }, [filtroSelecionado]);

  const fetchMensalidades = async () => {
    try {
<<<<<<< HEAD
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
=======
      const mensalidadesQ = query(collection(db, 'mensalidades'));
      const mensalidadesSnapshot = await getDocs(mensalidadesQ);
      const mensalidadesData = await Promise.all(mensalidadesSnapshot.docs.map(async (doc) => {
        const data = doc.data();
        const valor = await ValorPlano(data.plano);
        return { id: doc.id, ...data, valor: valor };
      }));
      setMensalidades(mensalidadesData);
    } catch (error) {
      console.error('Erro ao obter mensalidades:', error);
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    }
  };

  const fetchPlanos = async () => {
    try {
<<<<<<< HEAD
      const planosQ = query(collection(db, "planos"));
      const planosSnapshot = await getDocs(planosQ);
      const planosData = planosSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPlanos(planosData);
    } catch (error) {
      console.error("Erro ao obter planos:", error);
=======
      const planosQ = query(collection(db, 'planos'));
      const planosSnapshot = await getDocs(planosQ);
      const planosData = planosSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPlanos(planosData);
    } catch (error) {
      console.error('Erro ao obter planos:', error);
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    }
  };

  const ValorPlano = async (planoNome) => {
    try {
<<<<<<< HEAD
      const planoQ = query(
        collection(db, "planos"),
        where("nome", "==", planoNome)
      );
=======
      const planoQ = query(collection(db, 'planos'), where('nome', '==', planoNome));
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
      const planoSnapshot = await getDocs(planoQ);
      if (!planoSnapshot.empty) {
        return planoSnapshot.docs[0].data().preço;
      } else {
<<<<<<< HEAD
        console.error("Plano não encontrado:", planoNome);
        return null;
      }
    } catch (error) {
      console.error("Erro ao obter valor do plano:", error);
=======
        console.error('Plano não encontrado:', planoNome);
        return null;
      }
    } catch (error) {
      console.error('Erro ao obter valor do plano:', error);
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
      return null;
    }
  };

  const filtrarMensalidades = async (status) => {
    try {
      setFiltroSelecionado(status);
      let mensalidadesFiltradas = [];
<<<<<<< HEAD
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
=======
      if (status === 'Todos') {
        mensalidadesFiltradas = mensalidades;
      } else {
        mensalidadesFiltradas = mensalidades.filter(mensalidade => mensalidade.status === status);
      }
      setFilteredMensalidades(mensalidadesFiltradas);
    } catch (error) {
      console.error('Erro ao filtrar mensalidades:', error);
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    }
  };

  const buscarMensalidades = () => {
    const term = searchTerm.toLowerCase();
<<<<<<< HEAD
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
=======
    const mensalidadesFiltradas = mensalidades.filter(mensalidade =>
      mensalidade.nome.toLowerCase().includes(term) ||
      mensalidade.plano.toLowerCase().includes(term) ||
      mensalidade.status.toLowerCase().includes(term)
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    );
    setFilteredMensalidades(mensalidadesFiltradas);
  };

<<<<<<< HEAD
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
=======
  const definirComoPago = async (id) => {
    try {
      const mensalidadeRef = doc(db, 'mensalidades', id);
      const mensalidadeSnapshot = await getDoc(mensalidadeRef);
      if (mensalidadeSnapshot.exists()) {
        const mensalidadeData = mensalidadeSnapshot.data();
        if (mensalidadeData && mensalidadeData.vencimento && mensalidadeData.prazoLimite) {
          const dataVencimento = new Date(mensalidadeData.vencimento.seconds * 1000 + mensalidadeData.vencimento.nanoseconds / 1000000);
          const prazoLimite = new Date(mensalidadeData.prazoLimite.seconds * 1000 + mensalidadeData.prazoLimite.nanoseconds / 1000000);
          dataVencimento.setMonth(dataVencimento.getMonth() + 1);
          prazoLimite.setMonth(prazoLimite.getMonth() + 1);
          await updateDoc(mensalidadeRef, {
            status: 'Pago',
            vencimento: dataVencimento,
            prazoLimite: prazoLimite
          });
          fetchMensalidades();
        } else {
          console.error('Dados da mensalidade incompletos:', mensalidadeData);
        }
      } else {
        console.error('Mensalidade não encontrada:', id);
      }
    } catch (error) {
      console.error('Erro ao definir como pago:', error);
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    }
  };

  const editarPlano = (mensalidade) => {
    setSelectedMensalidade(mensalidade);
    setModalVisible(true);
  };

  const selectPlano = async (planoId) => {
    try {
<<<<<<< HEAD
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
=======
      const selectedPlano = planos.find(plano => plano.id === planoId);
      if (selectedPlano) {
        await updateDoc(doc(db, 'mensalidades', selectedMensalidade.id), { plano: selectedPlano.nome });
        fetchMensalidades();
        setModalVisible(false);
      } else {
        console.error('Plano não encontrado:', planoId);
      }
    } catch (error) {
      console.error('Erro ao selecionar plano:', error);
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    }
  };

  const buscarUsuariosSemMensalidades = async () => {
    try {
<<<<<<< HEAD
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
=======
      const usuariosQ = query(collection(db, 'usuarios'));
      const usuariosSnapshot = await getDocs(usuariosQ);
      const usuariosData = usuariosSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const usuariosSemMensalidades = usuariosData.filter(usuario =>
        !mensalidades.some(mensalidade => mensalidade.uid === usuario.id)
      );
      setUsuariosSemMensalidades(usuariosSemMensalidades);
    } catch (error) {
      console.error('Erro ao buscar usuários sem mensalidades:', error);
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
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
<<<<<<< HEAD
        comprovante: "", // Aqui você pode definir o link do comprovante se houver
        nome: usuarionome, // Defina o nome do usuário aqui
        plano: "Normal", // Defina o plano como 'Normal'
        prazoLimite: Timestamp.fromDate(prazoLimite), // Converter a data de prazoLimite para Timestamp
        status: "Pago", // Definir o status como 'Pago'
=======
        comprovante: '', // Aqui você pode definir o link do comprovante se houver
        nome: usuarionome, // Defina o nome do usuário aqui
        plano: 'Normal', // Defina o plano como 'Normal'
        prazoLimite: Timestamp.fromDate(prazoLimite), // Converter a data de prazoLimite para Timestamp
        status: 'Pago', // Definir o status como 'Pago'
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        uid: usuarioId, // Definir o UID do usuário
        vencimento: Timestamp.fromDate(dataVencimento), // Converter a data de vencimento para Timestamp
      };
      // Adicionar a nova mensalidade ao Firestore
<<<<<<< HEAD
      await addDoc(collection(db, "mensalidades"), novaMensalidade);
      console.log("Mensalidade adicionada com sucesso!");
      // Recarregar as mensalidades após adicionar uma nova
      fetchMensalidades();
    } catch (error) {
      console.error("Erro ao adicionar mensalidade:", error);
=======
      await addDoc(collection(db, 'mensalidades'), novaMensalidade);
      console.log('Mensalidade adicionada com sucesso!');
      // Recarregar as mensalidades após adicionar uma nova
      fetchMensalidades();
    } catch (error) {
      console.error('Erro ao adicionar mensalidade:', error);
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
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
<<<<<<< HEAD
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
=======
        <TouchableOpacity onPress={() => handleVisualizarComprovante(item.comprovante)}>
          <Text style={styles.linkText}>Visualizar Comprovante</Text>
        </TouchableOpacity>
      )}
      {(item.status === 'Aguardando Aprovação' || item.status === 'Aguardando Comprovante' || item.status === 'Não Pago') && (
        <TouchableOpacity onPress={() => definirComoPago(item.id)} style={styles.definirComoPagoButton}>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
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
<<<<<<< HEAD
                    <Text style={styles.planoText}>
                      {plano.nome} - {plano.preço}
                    </Text>
=======
                    <Text style={styles.planoText}>{plano.nome} - {plano.preço}</Text>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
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
<<<<<<< HEAD
            style={[
              styles.filterButton,
              filtroSelecionado === "Todos" && styles.filterButtonSelected,
            ]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Todos"
              filtrarMensalidades("Todos");
=======
            style={[styles.filterButton, filtroSelecionado === 'Todos' && styles.filterButtonSelected]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Todos"
              filtrarMensalidades('Todos');
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
            }}
          >
            <Text style={styles.buttonText}>Todos</Text>
          </TouchableOpacity>
          <TouchableOpacity
<<<<<<< HEAD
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
=======
            style={[styles.filterButton, filtroSelecionado === 'Aguardando Aprovação' && styles.filterButtonSelected]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Aguardando Aprovação"
              filtrarMensalidades('Aguardando Aprovação');
            }}>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
            <Text style={styles.buttonText}>Aguardando Aprovação</Text>
          </TouchableOpacity>

          <TouchableOpacity
<<<<<<< HEAD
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
=======
            style={[styles.filterButton, filtroSelecionado === 'Aguardando Comprovante' && styles.filterButtonSelected]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Aguardando Comprovante"
              filtrarMensalidades('Aguardando Comprovante');
            }}>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
            <Text style={styles.buttonText}>Aguardando Comprovante</Text>
          </TouchableOpacity>

          <TouchableOpacity
<<<<<<< HEAD
            style={[
              styles.filterButton,
              filtroSelecionado === "Pago" && styles.filterButtonSelected,
            ]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Pago"
              filtrarMensalidades("Pago");
            }}
          >
=======
            style={[styles.filterButton, filtroSelecionado === 'Pago' && styles.filterButtonSelected]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Pago"
              filtrarMensalidades('Pago');
            }}>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
            <Text style={styles.buttonText}>Pagos</Text>
          </TouchableOpacity>

          <TouchableOpacity
<<<<<<< HEAD
            style={[
              styles.filterButton,
              filtroSelecionado === "Não Pago" && styles.filterButtonSelected,
            ]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Não Pago"
              filtrarMensalidades("Não Pago");
            }}
          >
=======
            style={[styles.filterButton, filtroSelecionado === 'Não Pago' && styles.filterButtonSelected]}
            onPress={() => {
              limparFiltro(); // Limpa o estado antes de aplicar o filtro "Não Pago"
              filtrarMensalidades('Não Pago');
            }}>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
            <Text style={styles.buttonText}>Não Pagos</Text>
          </TouchableOpacity>

          <TouchableOpacity
<<<<<<< HEAD
            style={[
              styles.filterButton,
              filtroSelecionado === "Sem Mensalidade" &&
                styles.filterButtonSelected,
            ]}
            onPress={() => {
              limparFiltro();
              setFiltroSelecionado("Sem Mensalidade");
=======
            style={[styles.filterButton, filtroSelecionado === 'Sem Mensalidade' && styles.filterButtonSelected]}
            onPress={() => {
              limparFiltro();
              setFiltroSelecionado('Sem Mensalidade');
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
              buscarUsuariosSemMensalidades();
            }}
          >
            <Text style={styles.buttonText}>Sem Mensalidade</Text>
          </TouchableOpacity>
<<<<<<< HEAD
=======

>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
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
<<<<<<< HEAD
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
=======
        <TouchableOpacity style={styles.searchButton} onPress={buscarMensalidades}>
          <Text style={styles.buttonText}>Buscar</Text>
        </TouchableOpacity>
      </View>
      {(filtroSelecionado === 'Sem Mensalidade' && usuariosSemMensalidades.length > 0) && (
        <FlatList
          data={usuariosSemMensalidades}
          renderItem={({ item }) => (
            <View style={styles.itemContainer}>
              <Text style={styles.itemText}>Usuário: {item.NomeCompleto}</Text>
              <TouchableOpacity onPress={() => adicionarMensalidade(item.NomeCompleto, item.uid)}>
                <Text style={styles.adicionarMensalidadeButton}>Adicionar Mensalidade</Text>
              </TouchableOpacity>
            </View>
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
      )}
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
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
<<<<<<< HEAD
    backgroundColor: "#222222",
=======
    backgroundColor: '#222222',
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    padding: 20,
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterButton: {
<<<<<<< HEAD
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
=======
    backgroundColor: '#2ecc71',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  filterButtonSelected: {
    backgroundColor: '#27ae60',
  },
  buttonText: {
    color: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    marginBottom: 20,
  },
  input: {
    flex: 1,
<<<<<<< HEAD
    backgroundColor: "#333333",
    color: "#fff",
=======
    backgroundColor: '#333333',
    color: '#fff',
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    borderRadius: 5,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  searchButton: {
<<<<<<< HEAD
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
=======
    backgroundColor: '#2ecc71',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  definirComoPagoButton: {
    backgroundColor: '#2ecc71',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  editarPlanoButton: {
    backgroundColor: '#3498db',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    textAlign: 'center', // Centraliza o texto do botão
    color: '#fff', // Cor do texto do botão
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
  },
  listContainer: {
    paddingTop: 10,
    marginTop: 0,
  },
  itemContainer: {
<<<<<<< HEAD
    backgroundColor: "#333333",
=======
    backgroundColor: '#333333',
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  itemText: {
<<<<<<< HEAD
    color: "#fff",
    marginBottom: 5,
  },
  linkText: {
    color: "#2ecc71",
    fontSize: 16,
    textDecorationLine: "underline",
=======
    color: '#fff',
    marginBottom: 5,
  },
  linkText: {
    color: '#2ecc71',
    fontSize: 16,
    textDecorationLine: 'underline',
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    marginBottom: 5,
  },
  modalContainer: {
    flex: 1,
<<<<<<< HEAD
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
=======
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
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    marginBottom: 10,
  },
  planoItem: {
    padding: 10,
    borderBottomWidth: 1,
<<<<<<< HEAD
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
=======
    borderBottomColor: '#555',
  },
  planoText: {
    color: '#fff',
  },
  cancelButton: {
    backgroundColor: '#ff3333',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  adicionarMensalidadeButton: {
    backgroundColor: '#2ecc71',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
    marginTop: 10,
  },
});

export default GerenciarMensalidadesScreen;
