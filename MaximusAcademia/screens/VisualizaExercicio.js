import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";
import { db } from "../services/fireBaseConfig";
import {
  doc,
  getDoc,
  updateDoc,
  query,
  where,
  collection,
  getDocs,
} from "firebase/firestore";

const VisualizaExercicioScreen = ({ route, navigation }) => {
  const { exercicioIndex, idusuario, idTreino } = route.params;
  const [nomeExercicio, setNomeExercicio] = useState("");
  const [idExercicio, setIdExercicio] = useState("");
  const [carga, setCarga] = useState("");
  const [series, setSeries] = useState("");
  const [repeticoes, setRepeticoes] = useState("");
  const [tempo, setTempo] = useState("");
  const [modo, setModo] = useState("");
  const [exercicioUrl, setExercicioUrl] = useState("");
  const [alvo, setAlvo] = useState("");
  const [equipamento, setEquipamento] = useState("");
  const [musculosSecundarios, setMusculosSecundarios] = useState([]);
  const [instrucoes, setInstrucoes] = useState([]);

  useEffect(() => {
    const fetchExercicio = async () => {
      try {
        console.log(
          "Fetching exercicio index:",
          exercicioIndex,
          "from treino:",
          idTreino
        );
        const treinoDocRef = doc(db, "treinos", idTreino);
        const treinoDocSnapshot = await getDoc(treinoDocRef);

        if (treinoDocSnapshot.exists()) {
          const treinoData = treinoDocSnapshot.data();
          const exercicioData = treinoData.exercicios[exercicioIndex];
          console.log("Exercicio data:", exercicioData);
          setNomeExercicio(exercicioData?.nomeExercicio || "");
          setIdExercicio(exercicioData?.id || "");
          setCarga(exercicioData?.carga || "");
          setSeries(exercicioData?.series || "");
          setRepeticoes(exercicioData?.repeticoes || "");
          setTempo(exercicioData?.tempo || "");
          setModo(exercicioData?.modo || "");

          const exercicioQuery = query(
            collection(db, "exercicios"),
            where("id", "==", exercicioData.id)
          );
          const exercicioQuerySnapshot = await getDocs(exercicioQuery);

          if (!exercicioQuerySnapshot.empty) {
            const dadosExercicio = exercicioQuerySnapshot.docs[0].data();
            console.log("Dados Exercicio data:", dadosExercicio);
            setAlvo(dadosExercicio?.target || "");
            setEquipamento(dadosExercicio?.equipment || "");
            setMusculosSecundarios(dadosExercicio?.secondaryMuscles || []);
            setInstrucoes(dadosExercicio?.instructions || []);
            setExercicioUrl(dadosExercicio?.gifUrl || "");
          } else {
            console.log(
              "Nenhum documento encontrado para o exercício com o ID fornecido."
            );
          }
        } else {
          console.log(
            "Nenhum documento encontrado para o treino com o ID fornecido."
          );
        }
      } catch (error) {
        console.error("Erro ao buscar dados do exercício:", error);
      }
    };

    fetchExercicio();
  }, [exercicioIndex, idTreino]);

  const handleSalvar = async () => {
    try {
      console.log("Salvando exercício index:", exercicioIndex);
      const treinoDocRef = doc(db, "treinos", idTreino);
      const treinoDocSnapshot = await getDoc(treinoDocRef);
      if (treinoDocSnapshot.exists()) {
        const treinoData = treinoDocSnapshot.data();
        treinoData.exercicios[exercicioIndex] = {
          ...treinoData.exercicios[exercicioIndex],
          carga: parseInt(carga),
        };
        await updateDoc(treinoDocRef, { exercicios: treinoData.exercicios });
        console.log("Exercício salvo com sucesso");
        navigation.goBack();
      } else {
        console.log(
          "Nenhum documento encontrado para o treino com o ID fornecido."
        );
      }
    } catch (error) {
      console.error("Erro ao salvar exercício:", error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.imageContainer}>
          {exercicioUrl ? (
            <Image
              style={styles.exerciseImage}
              source={{ uri: exercicioUrl }}
            />
          ) : (
            <Text style={styles.noImageText}>Imagem não disponível</Text>
          )}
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
          {modo === "repeticoes" ? (
            <>
              <Text style={styles.label}>Repetições:</Text>
              <Text style={styles.text}>{repeticoes}</Text>
            </>
          ) : (
            <>
              <Text style={styles.label}>Tempo:</Text>
              <Text style={styles.text}>{tempo} segundos</Text>
            </>
          )}

          <Text style={styles.label}>Alvo:</Text>
          <Text style={styles.text}>{alvo}</Text>

          <Text style={styles.label}>Equipamento:</Text>
          <Text style={styles.text}>{equipamento}</Text>

          <Text style={styles.label}>Músculos Secundários:</Text>
          {musculosSecundarios.map((musculo, index) => (
            <Text key={index} style={styles.text}>
              {musculo}
            </Text>
          ))}

          <Text style={styles.label}>Instruções:</Text>
          {instrucoes.map((instrucao, index) => (
            <Text key={index} style={styles.text}>
              {index +1}. {instrucao}
            </Text>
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
    backgroundColor: "#222222",
    paddingTop: 20,
    paddingBottom: 60,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: "#333333",
    borderRadius: 10,
    marginBottom: 20,
    overflow: "hidden",
  },
  imageContainer: {
    alignItems: "center",
  },
  exerciseImage: {
    width: 400,
    height: 400,
  },
  noImageText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    marginTop: 20,
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
    color: "#2DCC70",
  },
  text: {
    fontSize: 16,
    marginBottom: 8,
    color: "#FFFFFF",
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 8,
    paddingLeft: 8,
    color: "white",
  },
  button: {
    backgroundColor: "#2DCC70",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default VisualizaExercicioScreen;
