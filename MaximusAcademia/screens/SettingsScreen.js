import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Share,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../services/fireBaseConfig";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import LoadingScreen from "./Loading";

const SettingsScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [imagem, setImagem] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [docId, setDocId] = useState(null);
  const [telefoneError, setTelefoneError] = useState(null);
  const [emailError, setEmailError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const loadUserData = async () => {
    setIsLoading(true);
    try {
      const currentUser = await AsyncStorage.getItem("userToken");
      if (currentUser) {
        const uid = currentUser;
        const q = query(collection(db, "usuarios"), where("uid", "==", uid));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const userData = querySnapshot.docs[0].data();
          setDocId(querySnapshot.docs[0].id);
          setName(userData.NomeCompleto);
          setTelefone(userData.Telefone);
          setEmail(userData.Email);
          setImagem(userData.imagem_perfil || "");
          setIsLoading(false);
        } else {
          setIsLoading(false);
          console.log("Usuário não encontrado.");
        }
      }
    } catch (error) {
      setIsLoading(false);
      console.log("Erro ao carregar dados do usuário:", error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadUserData();
    }, [])
  );

  // Função para fazer logout
  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await AsyncStorage.removeItem("userToken");
      await AsyncStorage.removeItem("userType");
      setIsLoading(false);
      navigation.replace("Login"); // Redireciona para a tela de login após o logout
    } catch (error) {
      setIsLoading(false);
      console.error("Erro ao realizar logout:", error);
    }
  };

  const handleSobre = async () => {
    navigation.navigate("Sobre");
  };

  const handleShare = async () => {
    try {
      const result = await Share.share({
        message: "Confira este aplicativo incrível!",
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log("Compartilhado com sucesso");
        } else {
          console.log("Compartilhado com sucesso");
        }
      } else if (result.action === Share.dismissedAction) {
        console.log("Compartilhamento cancelado");
      }
    } catch (error) {
      console.error("Erro ao compartilhar:", error.message);
    }
  };

  // Função para navegar para a tela de edição do perfil
  const handleEditProfile = () => {
    navigation.navigate("Profile");
  };
  const handleCompartilhar = () => {
    navigation.navigate("Compartilhar");
  };

  if (isLoading) {
    return (
      <LoadingScreen></LoadingScreen>
    )
  }

  return (
      <View style={styles.container}>
        <TouchableOpacity onPress={handleEditProfile}>
          <View style={styles.userDataContainer}>
            {imagem ? (
              <Image source={{ uri: imagem }} style={styles.userImage} />
            ) : (
              <Ionicons name="person-circle-outline" size={140} color="white" />
            )}
            <Text style={styles.userName}>{name}</Text>
            <Text style={styles.userEmail}>{email}</Text>
            <Text style={styles.userPhoneNumber}>{telefone}</Text>
            <Ionicons name="create-outline" size={24} color="white" />
          </View>
        </TouchableOpacity>
        <ScrollView style={styles.settingsContainer}>
          <TouchableOpacity onPress={handleSobre} style={styles.settingItem}>
            <Text style={styles.settingText}>Sobre</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShare} style={styles.settingItem}>
            <Text style={styles.settingText}>Compartilhar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>Ajuda e Suporte</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleLogout} style={styles.logout}>
            <Text style={styles.logoutText}>Logout</Text>
            <Ionicons name="exit-outline" color={"white"} />
          </TouchableOpacity>
        </ScrollView>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222222",
    padding: 16,
  },
  userDataContainer: {
    marginBottom: 20,
    alignItems: "center",
  },
  userImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  userEmail: {
    fontSize: 16,
    color: "white",
  },
  userPhoneNumber: {
    fontSize: 16,
    color: "white",
  },
  settingsContainer: {
    marginTop: 20,
  },
  settingItem: {
    backgroundColor: "#333333",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  settingText: {
    color: "white",
    fontSize: 16,
  },
  logout: {
    backgroundColor: "red",
    alignItems: "center",
    color: "white",
    padding: 10,
    borderRadius: 10,
    flexDirection: "row", // Alinha o ícone à direita do texto
    justifyContent: "center", // Centraliza o conteúdo horizontalmente
  },
  logoutText: {
    color: "white",
    marginRight: 10,
  },
});

export default SettingsScreen;
