import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { db } from "../services/fireBaseConfig"; // ajuste conforme necessário
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import LoadingScreen from "./Loading";

const UserScreen = ({ navigation }) => {
  const [phraseOfDay, setPhraseOfDay] = useState("");
  const [notices, setNotices] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const phraseDoc = await getDoc(doc(db, "dashboardData", "phraseOfDay"));
        if (phraseDoc.exists()) {
          setPhraseOfDay(phraseDoc.data().text);
          console.log("Frase do dia:", phraseDoc.data().text);
        } else {
          console.error("No such document for phraseOfDay!");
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

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Frase do Dia:</Text>
        <Text style={styles.text}>{phraseOfDay}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Quadro de Avisos:</Text>
        {notices.length === 0 ? (
          <Text style={styles.text}>Nenhum aviso disponível</Text>
        ) : (
          notices.map((notice) => (
            <View key={notice.id} style={styles.noticeContainer}>
              <Text style={styles.dateText}>{notice.date}</Text>
              <Text style={styles.text}>{notice.text}</Text>
            </View>
          ))
        )}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Timer")}
      >
        <Text style={styles.buttonText}>Timer</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222222",
    padding: 20,
    alignItems: "center",
  },
  card: {
    marginBottom: 20,
    backgroundColor: "#333333",
    borderRadius: 10,
    padding: 15,
    width: "100%",
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "white",
  },
  dateText: {
    fontSize: 12,
    color: "grey",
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
  noticeContainer: {
    marginBottom: 10,
  },
  noticeTextContainer: {
    flex: 1,
  },
});

export default UserScreen;
