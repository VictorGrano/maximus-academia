import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { db } from "../services/fireBaseConfig"; // ajuste conforme necessário
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  deleteDoc,
} from "firebase/firestore";
import { format } from "date-fns";
import { Ionicons } from "@expo/vector-icons";
import LoadingScreen from "./Loading";

const PersonalDashboard = ({ navigation }) => {
  const [phraseOfDay, setPhraseOfDay] = useState("");
  const [notices, setNotices] = useState([]);
  const [newNotice, setNewNotice] = useState("");
  const [isEditingPhrase, setIsEditingPhrase] = useState(false);
  const [editingNoticeId, setEditingNoticeId] = useState(null);
  const [editingNoticeText, setEditingNoticeText] = useState("");
  const [isAddingNotice, setIsAddingNotice] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const phraseDoc = await getDoc(doc(db, "dashboardData", "phraseOfDay"));
        if (phraseDoc.exists()) {
          setPhraseOfDay(phraseDoc.data().text);
        }

        // Fetch notices
        const noticesCollection = await getDocs(collection(db, "notices"));
        const noticesList = [];
        noticesCollection.forEach((doc) => {
          noticesList.push({ id: doc.id, ...doc.data() });
        });
        setNotices(noticesList);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };

    fetchData();
  }, []);

  const savePhrase = async () => {
    try {
      await setDoc(doc(db, "dashboardData", "phraseOfDay"), {
        text: phraseOfDay,
      });
      setIsEditingPhrase(false);
    } catch (error) {
      console.error("Error saving phrase: ", error);
    }
  };

  const addNotice = async () => {
    try {
      const currentDate = format(new Date(), "dd/MM/yyyy");
      const docRef = await addDoc(collection(db, "notices"), {
        text: newNotice,
        date: currentDate,
      });
      setNotices([
        ...notices,
        { id: docRef.id, text: newNotice, date: currentDate },
      ]);
      setNewNotice("");
      setIsAddingNotice(false);
    } catch (error) {
      console.error("Error adding notice: ", error);
    }
  };

  const updateNotice = async (id) => {
    try {
      await setDoc(doc(db, "notices", id), {
        text: editingNoticeText,
        date: notices.find((n) => n.id === id).date,
      });
      setNotices(
        notices.map((n) =>
          n.id === id ? { ...n, text: editingNoticeText } : n
        )
      );
      setEditingNoticeId(null);
      setEditingNoticeText("");
    } catch (error) {
      console.error("Error updating notice: ", error);
    }
  };

  const deleteNotice = async (id) => {
    try {
      await deleteDoc(doc(db, "notices", id));
      setNotices(notices.filter((notice) => notice.id !== id));
    } catch (error) {
      console.error("Error deleting notice: ", error);
    }
  };

  if(isLoading) {
    return (
      <LoadingScreen/>
    );
  }
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.phraseHeader}>
          <Text style={styles.heading}>Frase do Dia:</Text>
          <TouchableOpacity
            style={styles.editIcon}
            onPress={() => setIsEditingPhrase(true)}
          >
            <Ionicons name="pencil" size={24} color="white" />
          </TouchableOpacity>
        </View>
        {isEditingPhrase ? (
          <View>
            <TextInput
              style={styles.input}
              value={phraseOfDay}
              onChangeText={setPhraseOfDay}
            />
            <TouchableOpacity style={styles.button} onPress={savePhrase}>
              <Text style={styles.buttonText}>Salvar Frase</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <Text style={styles.text}>{phraseOfDay}</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Quadro de Avisos:</Text>
        {notices.map((notice) => (
          <View key={notice.id} style={styles.noticeContainer}>
            {editingNoticeId === notice.id ? (
              <View>
                <TextInput
                  style={styles.input}
                  value={editingNoticeText}
                  onChangeText={setEditingNoticeText}
                />
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => updateNotice(notice.id)}
                >
                  <Text style={styles.buttonText}>Salvar Aviso</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.row}>
                <View style={styles.noticeTextContainer}>
                  <Text style={styles.dateText}>{notice.date}</Text>
                  <Text style={styles.text}>{notice.text}</Text>
                </View>
                <View style={styles.iconsContainer}>
                  <TouchableOpacity
                    onPress={() => {
                      setEditingNoticeId(notice.id);
                      setEditingNoticeText(notice.text);
                    }}
                  >
                    <Ionicons name="pencil" size={24} color="white" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => deleteNotice(notice.id)}>
                    <Ionicons name="trash" size={24} color="#e74c3c" />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        ))}
        {isAddingNotice ? (
          <View>
            <TextInput
              style={styles.input}
              value={newNotice}
              onChangeText={setNewNotice}
            />
            <TouchableOpacity style={styles.button} onPress={addNotice}>
              <Text style={styles.buttonText}>Salvar Aviso</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.button}
            onPress={() => setIsAddingNotice(true)}
          >
            <Text style={styles.buttonText}>Adicionar Aviso</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate("CriaTreinos")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Criar e Editar Treinos</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate("EditarPredefinidos")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Treinos Predefinidos</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Timer")}
      >
        <Text style={styles.buttonText}>Timer</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate("Biblioteca")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Biblioteca de Exercícios</Text>
      </TouchableOpacity>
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
    backgroundColor: "#333333",
    borderRadius: 10,
    padding: 15,
    position: "relative",
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "white",
  },
  text: {
    fontSize: 16,
    color: "white",
  },
  dateText: {
    fontSize: 12,
    color: "grey",
  },
  input: {
    backgroundColor: "#555555",
    borderRadius: 5,
    padding: 10,
    color: "white",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#2DCC70",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: 50,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  noticeContainer: {
    marginBottom: 10,
  },
  noticeTextContainer: {
    flex: 1,
  },
  iconsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  deleteText: {
    color: "#e74c3c",
    fontSize: 16,
  },
  phraseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  editIcon: {
    position: "absolute",
    top: 1,
    right: 15,
  },
});

export default PersonalDashboard;
