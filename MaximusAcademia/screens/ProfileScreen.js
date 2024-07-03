import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
} from "react-native";
import {
  getDocs,
  updateDoc,
  doc,
  collection,
  query,
  where,
  getDoc,
} from "firebase/firestore";
import { auth, db, storage } from "../services/fireBaseConfig";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import LoadingScreen from "./Loading";

const ProfileScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [docId, setDocId] = useState(null);
  const [telefoneError, setTelefoneError] = useState(null);
  const [emailError, setEmailError] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [localImage, setLocalImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadUserData = async () => {
      setIsLoading(true);
      try {
        const currentUser = auth.currentUser;
        if (currentUser) {
          const uid = currentUser.uid;
          const q = query(collection(db, "usuarios"), where("uid", "==", uid));
          const querySnapshot = await getDocs(q);

          if (!querySnapshot.empty) {
            const userData = querySnapshot.docs[0].data();
            setDocId(querySnapshot.docs[0].id);
            setName(userData.NomeCompleto);
            setTelefone(userData.Telefone);
            setEmail(userData.Email);
            if (userData.imagem_perfil) {
              setImageUrl(userData.imagem_perfil);
            }
            setIsLoading(false);
          } else {
            console.log("Usuário não encontrado.");
            setIsLoading(false);
          }
        }
      } catch (error) {
        console.log("Erro ao carregar dados do usuário:", error);
        setIsLoading(false);
      }
    };
    loadUserData();
  }, []);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      if (localImage) {
        const response = await fetch(localImage);
        const blob = await response.blob();
        const storageRef = ref(storage, `fotos_perfil/${auth.currentUser.uid}`);
        await uploadBytes(storageRef, blob);

        const downloadURL = await getDownloadURL(storageRef);
        setImageUrl(downloadURL);
      }
      if (docId) {
        const userRef = doc(db, "usuarios", docId);
        const userDoc = await getDoc(userRef);

        if (userDoc.exists()) {
          const userData = userDoc.data();
          const updatedData = {
            NomeCompleto:
              name !== userData.NomeCompleto ? name : userData.NomeCompleto,
            Email: email !== userData.Email ? email : userData.Email,
            Telefone:
              telefone !== userData.Telefone ? telefone : userData.Telefone,
            imagem_perfil: localImage || userData.imagem_perfil,
          };

          await updateDoc(userRef, updatedData);
          setIsLoading(false);
          console.log("Dados do usuário atualizados com sucesso!");
          Alert.alert("Sucesso", "Dados do usuário atualizados com sucesso!");
          navigation.goBack();
        } else {
          console.log("Documento do usuário não encontrado.");
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
        console.log("ID do documento não encontrado.");
      }
    } catch (error) {
      setIsLoading(false);
      console.error("Erro ao atualizar dados do usuário:", error);
    }
  };

  const handleImageUpload = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert("Permissão para acessar a galeria é necessária.");
      return;
    }
    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!pickerResult.canceled) {
      setLocalImage(pickerResult.assets[0].uri);
    }
  };

  const formatTelefone = (input) => {
    let formatted = input.replace(/\D/g, "");
    formatted = formatted.replace(/^(\d{2})(\d)/g, "($1) $2");
    formatted = formatted.replace(/(\d)(\d{4})$/, "$1-$2");
    setTelefone(formatted);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Editar Perfil</Text>
        <Ionicons name="create-outline" style={styles.icon} size={24} />
      </View>
      <TouchableOpacity onPress={handleImageUpload}>
        <View style={styles.imageContainer}>
          {imageUrl || localImage ? (
            <Image
              source={{ uri: localImage ? localImage : imageUrl }}
              style={styles.image}
            />
          ) : (
            <Ionicons name="camera-outline" size={24} color="#9b9b9b" />
          )}
          <Ionicons
            name="pencil"
            size={24}
            color="#2DCC70"
            style={styles.editIcon}
          />
        </View>
      </TouchableOpacity>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={(text) => setName(text)}
        placeholder="Nome"
        placeholderTextColor="gray"
      />
      <TextInput
        style={styles.input}
        value={telefone}
        onChangeText={(input) => formatTelefone(input)}
        keyboardType="phone-pad"
        maxLength={15}
        placeholder="Telefone"
        placeholderTextColor="gray"
      />
      {telefoneError && <Text style={styles.errorText}>{telefoneError}</Text>}
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={(text) => setEmail(text)}
        keyboardType="email-address"
        placeholder="Email"
        placeholderTextColor="gray"
      />
      {emailError && <Text style={styles.errorText}>{emailError}</Text>}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#222222",
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  icon: {
    color: "#2DCC70",
    marginLeft: 10,
  },
  title: {
    color: "white",
    fontSize: 30,
  },
  imageContainer: {
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
    width: 120,
    height: 120,
    borderRadius: 60,
    position: "relative",
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  editIcon: {
    position: "absolute",
    right: 0,
    bottom: 0,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 3,
  },
  input: {
    width: "100%",
    height: 40,
    borderColor: "#9b9b9b",
    borderBottomWidth: 1,
    paddingLeft: 8,
    fontFamily: "sans-serif",
    fontSize: 18,
    padding: 7,
    margin: 10,
    color: "#ffffff",
  },
  button: {
    backgroundColor: "#2DCC70",
    alignItems: "center",
    justifyContent: "center",
    width: 100,
    height: 60,
    borderRadius: 10,
    margin: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  errorText: {
    color: "red",
    marginBottom: 8,
  },
});

export default ProfileScreen;
