import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { db } from '../services/fireBaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const VisualizaExercicioScreen = ({ route, navigation }) => {
  const { exercicio, idusuario, idTreino } = route.params;
  const [nomeExercicio, setNomeExercicio] = useState('');
  const [carga, setCarga] = useState('');
  const [series, setSeries] = useState('');
  const [repeticoes, setRepeticoes] = useState('');
  const [treinoId, setTreinoId] = useState(null);
  const [exercicioUrl, setExercicioUrl] = useState(null);
  const [alvo, setAlvo] = useState('');
  const [equipamento, setEquipamento] = useState('');
  const [musculosSecundarios, setMusculosSecundarios] = useState([]);
  const [instrucoes, setInstrucoes] = useState([]);

  useEffect(() => {
    const fetchExercicio = async () => {
      try {
        const exercicioDocRef = doc(db, 'treinos', idTreino, 'exercicios', exercicio);
        const exercicioDocSnapshot = await getDoc(exercicioDocRef);
        
        if (exercicioDocSnapshot.exists()) {
          const data = exercicioDocSnapshot.data();
          setNomeExercicio(data.nomeExercicio);
          setCarga(data.carga);
          setSeries(data.series);
          setRepeticoes(data.repeticoes);
          const dadosExercicioRef = doc(db, 'exercicios', data.exercicioId);
          const dadosexercicioSnapshot = await getDoc(dadosExercicioRef);
          if (dadosexercicioSnapshot.exists()) {
            const dadosExercicio = dadosexercicioSnapshot.data();
            setAlvo(dadosExercicio.alvo);
            setEquipamento(dadosExercicio.equipamento);
            setMusculosSecundarios(dadosExercicio.musculosSecundarios);
            setInstrucoes(dadosExercicio.instrucoes || []);
            setExercicioUrl(dadosExercicio.urlImagem); // Definindo instruções como um array vazio se não houver instruções
          } else {
            console.log('Nenhum documento encontrado para o exercício com o ID fornecido.');
            console.log(data.exercicioId);
          }
        } else {
          console.log('Nenhum documento encontrado para o exercício com o ID fornecido.');
          console.log(exercicio);
        }
      } catch (error) {
        console.error('Erro ao buscar dados do exercício:', error);
      }
    };      

    fetchExercicio();
  }, [exercicio, idTreino]);

  const handleSalvar = async () => {
    try {
      const exercicioRef = doc(db, 'treinos', treinoId, 'exercicios', exercicio);
      await updateDoc(exercicioRef, {
        carga: parseInt(carga),
        series: parseInt(series),
      });

      navigation.goBack();
    } catch (error) {
      console.error('Erro ao salvar exercício:', error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.imageContainer}>
        <Image style={styles.exerciseImage} source={{uri: exercicioUrl}} />
        </View>
        <View style={styles.content}>
          <Text style={styles.label}>Nome do Exercício:</Text>
          <Text style={styles.text}>{nomeExercicio}</Text>
          
          <Text style={styles.label}>Carga:</Text>
          <TextInput
            style={styles.input}
            value={carga}
            onChangeText={setCarga}
            keyboardType="numeric"
          />
          
          <Text style={styles.label}>Séries:</Text>
          <Text style={styles.text}>{series}</Text>
          
          <Text style={styles.label}>Repetições:</Text>
          <Text style={styles.text}>{repeticoes}</Text>
          
          <Text style={styles.label}>Alvo:</Text>
          <Text style={styles.text}>{alvo}</Text>
          
          <Text style={styles.label}>Equipamento:</Text>
          <Text style={styles.text}>{equipamento}</Text>
          
          <Text style={styles.label}>Músculos Secundários:</Text>
          {musculosSecundarios.map((musculo, index) => (
            <Text key={index} style={styles.text}>{musculo}</Text>
          ))}
          
          <Text style={styles.label}>Instruções:</Text>
          {instrucoes.map((instrucao, index) => (
            <Text key={index} style={styles.text}>{instrucao}</Text>
          ))}
          
          <TouchableOpacity style={styles.button} onPress={handleSalvar}>
            <Text style={styles.buttonText}>Salvar Alterações</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#222222',
    paddingTop: 20,
    paddingBottom: 60,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#333333',
    borderRadius: 10,
    marginBottom: 20,
    overflow: 'hidden',
  },
  imageContainer: {
    alignItems: 'center',
  },
  exerciseImage: {
    alignItems: 'center',
    width: 400,
    height: 400,
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
    color: '#2ecc71',
  },
  text: {
    fontSize: 16,
    marginBottom: 8,
    color: '#FFFFFF',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 8,
    paddingLeft: 8,
    color: 'black',
  },
  button: {
    backgroundColor: '#2ecc71',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default VisualizaExercicioScreen;
