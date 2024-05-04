import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, getDocs, query, where, updateDoc, doc, onSnapshot } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, auth, storage } from '../services/fireBaseConfig';

const MensalidadeScreen = () => {
  const [uid, setUid] = useState('');
  const [mensalidades, setMensalidades] = useState([]);
  const [comprovante, setComprovante] = useState(false);
  const [documento, setDocumento] = useState(null);

  useEffect(() => {
    const fetchUid = async () => {
      try {
        const storedUid = await AsyncStorage.getItem('uid');
        if (storedUid !== null) {
          setUid(storedUid);
          getMensalidade(storedUid);
        } else {
          // Tratar o caso em que o uid não está armazenado no AsyncStorage
        }
      } catch (error) {
        console.error('Erro ao recuperar o uid do AsyncStorage:', error);
      }
    };

    fetchUid();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        getMensalidade(user.uid);
      } else {
        setUid('');
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    const unsubscribeSnapshot = onSnapshot(collection(db, 'mensalidades'), (snapshot) => {
      const updatedMensalidades = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setMensalidades(updatedMensalidades);
    });

    return () => {
      unsubscribeSnapshot();
    };
  }, []);

  const getMensalidade = async (uid) => {
    try {
      const mensalidadeQ = query(
        collection(db, 'mensalidades'),
        where('uid', '==', uid),
      );
      const mensalidadeSnapshot = await getDocs(mensalidadeQ);
      const mensalidadesData = mensalidadeSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

      const mensalidadesComPlanos = await Promise.all(
        mensalidadesData.map(async (mensalidade) => {
          const planoQ = query(
            collection(db, 'planos'),
            where('nome', '==', mensalidade.plano),
          );
          const planoSnapshot = await getDocs(planoQ);
          const planoData = planoSnapshot.docs.map((doc) => doc.data());
          return { ...mensalidade, planos: planoData };
        })
      );

      setMensalidades(mensalidadesComPlanos);
      updateStatusMensalidade(mensalidadesComPlanos); // Chamando a função para atualizar o status
    } catch (error) {
      console.error('Erro ao obter mensalidades:', error);
    }
  }

  const isPeriodoPagamento = (vencimento, prazoLimite) => {
    const hoje = new Date();
    return hoje >= vencimento.toDate() && hoje <= prazoLimite.toDate();
  }

  const updateStatusMensalidade = async (mensalidades) => {
    try {
      for (const mensalidade of mensalidades) {
        if (mensalidade.status === 'Aguardando Comprovante') {
          continue;
        }
        if (isPeriodoPagamento(mensalidade.vencimento, mensalidade.prazoLimite)) {
          await updateDoc(doc(db, 'mensalidades', mensalidade.id), { status: 'Em Aberto' });
        } else if (mensalidade.status && mensalidade.status === 'Em Aberto' && new Date() > mensalidade.prazoLimite.toDate()) {
          await updateDoc(doc(db, 'mensalidades', mensalidade.id), { status: 'Não Pago' });
        }
      }
    } catch (error) {
      console.error('Erro ao atualizar status da mensalidade:', error);
    }
  }

  const handlePagar = async (mensalidadeId, link) => {
    try {
      await Linking.openURL(link);
      await updateDoc(doc(db, 'mensalidades', mensalidadeId), { status: 'Aguardando Comprovante' });
    } catch (error) {
      console.error('Erro ao abrir URL:', error);
    }
  }

  const handleAnexarComprovante = async () => {
    try {
      // Usando DocumentPicker para obter o documento PDF
      const result = await DocumentPicker.getDocumentAsync({ type: 'application/pdf' });
      console.log(result);
  
      // Acessando o URI do documento selecionado
      const documentoURI = result.assets[0].uri;
      console.log(documentoURI);
  
      // Definindo o URI do documento no estado
      setDocumento(documentoURI);
  
      // Atualizando o estado para indicar que um comprovante foi selecionado
      setComprovante(true);
    } catch (error) {
      console.error('Erro ao selecionar o documento:', error);
    }
  };  

  const handleEnviarPagamento = async () => {
    try {
      if (documento) {
        const nomePessoa = mensalidades[0].nome; // Supondo que o nome da pessoa esteja disponível nos dados da mensalidade
        const storageRef = ref(storage, `comprovantes/${nomePessoa}`); // Caminho para a pasta "comprovantes" com o nome da pessoa e o nome original do arquivo
        const response = await fetch(documento); // Baixa o arquivo da URI
        const blob = await response.blob(); // Converte a resposta para um blob
        const metadata = {
          contentType: 'application/pdf'
        };
        await uploadBytes(storageRef, blob, metadata); // Upload do blob para o armazenamento
        const downloadURL = await getDownloadURL(storageRef);
        await updateDoc(doc(db, 'mensalidades', mensalidades[0].id), { status: 'Aguardando Aprovação' });
        await updateDoc(doc(db, 'mensalidades', mensalidades[0].id), { comprovante: downloadURL });
  
        // Restante do código para lidar com o envio do pagamento...
      } else {
        console.error('Documento não selecionado ou não há mensalidades disponíveis.');
      }
    } catch (error) {
      console.error('Erro ao enviar o pagamento:', error);
    }
  };

  const getStatusTextColor = (status) => {
    switch (status) {
      case 'Aguardando Comprovante':
        return 'yellow';
      case 'Pago':
        return '#2ecc71';
      case 'Em Aberto':
        return 'white';
      case 'Não Pago':
        return 'red';
      default:
        return 'white';
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minha Mensalidade</Text>
      {mensalidades.map((mensalidade, index) => (
        <View key={index} style={styles.dataContainer}>
          <View style={styles.infoContainer}>
            <Text style={styles.data}>Plano: {mensalidade.plano}</Text>
            <Text style={styles.statusLabel}>Status: <Text style={{ color: getStatusTextColor(mensalidade.status) }}>{mensalidade.status}</Text></Text>
            <Text style={styles.data}>Período de Pagamento: {isPeriodoPagamento(mensalidade.vencimento, mensalidade.prazoLimite) ? 'Aberto' : 'Fechado'}</Text>
          </View>
          <View style={styles.infoContainer}>
            {mensalidade.planos && mensalidade.planos.map((plano, index) => (
              <View key={index}>
                <Text style={styles.data}>Benefícios: {plano.beneficios}</Text>
<<<<<<< HEAD
                <Text style={styles.data}>Valor:<Text style={styles.valorDestacado}>R${plano.preço}</Text></Text>
=======
                <Text style={styles.data}>Valor: <Text style={styles.valorDestacado}>{plano.preço}</Text></Text>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
              </View>
            ))}
          </View>
          {mensalidade.status !== 'Aguardando Aprovação' && ( // Oculta os botões se o status for 'Aguardando Aprovação'
            <>
              {mensalidade.status == 'Aguardando Comprovante' && ( // Mostra o botão "Anexar Comprovante" se o status não for 'Aguardando Comprovante'
                <TouchableOpacity onPress={handleAnexarComprovante}>
                  <View style={styles.button}>
                    <Text style={styles.buttonText}>Anexar Comprovante</Text>
                  </View>
                </TouchableOpacity>
              )}
              {isPeriodoPagamento(mensalidade.vencimento, mensalidade.prazoLimite) && mensalidade.status !== 'Aguardando Comprovante' && ( // Mostra o botão "Pagar" apenas se estiver no período de pagamento
                <TouchableOpacity onPress={() => handlePagar(mensalidade.id, mensalidade.planos[0].link)}>
                  <View style={styles.button}>
                    <Text style={styles.buttonText}>Pagar</Text>
                  </View>
                </TouchableOpacity>
              )}
              {comprovante && ( // Mostra o botão "Enviar Pagamento" apenas se um comprovante foi anexado
                <TouchableOpacity onPress={handleEnviarPagamento}>
                  <View style={styles.button}>
                    <Text style={styles.buttonText}>Enviar Pagamento</Text>
                  </View>
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222222',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  dataContainer: {
    backgroundColor: '#444444',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  infoContainer: {
    marginBottom: 10,
  },
  data: {
    color: 'white',
    fontSize: 16,
    marginBottom: 5,
  },
  valorDestacado: {
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  button: {
    backgroundColor: '#2ecc71',
    borderRadius: 5,
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  statusLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 5,
  },
});

export default MensalidadeScreen;
