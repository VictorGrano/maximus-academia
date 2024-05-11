import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { auth, db, storage } from "../services/fireBaseConfig";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth"; // Importe sendEmailVerification
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import LoadingScreen from "./Loading";

const RegistroScreen = () => {
  const navigation = useNavigation();
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [error, setError] = useState("");
  const [localImage, setLocalImage] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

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
      console.log(localImage);
    }
  };

  const formatarTelefone = (input) => {
    const cleaned = ("" + input).replace(/\D/g, "");
    const match = cleaned.match(/^(\d{0,2})(\d{0,5})(\d{0,4})$/);
    if (match) {
      setTelefone(
        !match[2]
          ? match[1]
          : "(" + match[1] + ") " + match[2] + (match[3] ? "-" + match[3] : "")
      );
    }
  };

  const verificarTelefoneExistente = async (telefone) => {
    const telefoneQuery = query(
      collection(db, "usuarios"),
      where("Telefone", "==", telefone)
    );
    const telefoneSnapshot = await getDocs(telefoneQuery);
    return !telefoneSnapshot.empty;
  };

  const registrarUsuario = async () => {
    if (
      email &&
      senha &&
      nomeCompleto &&
      telefone &&
      senha === confirmarSenha
    ) {
      if (senha.length >= 6) {
        try {
          const telefoneExistente = await verificarTelefoneExistente(telefone);
          if (telefoneExistente) {
            setError("Este telefone já está associado a uma conta existente.");
            return;
          }
          if (!localImage) {
            setError("Selecione uma imagem para seu perfil!");
            return;
          }
          setIsLoading(true);
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            senha
          );
          const user = userCredential.user;
          const response = await fetch(localImage);
          const blob = await response.blob();
          const storageRef = ref(storage, `fotos_perfil/${user.uid}`);
          await uploadBytes(storageRef, blob);
          const downloadURL = await getDownloadURL(storageRef);
          setImageUrl(downloadURL); // Atualiza a URL da imagem
          // await sendEmailVerification(user);
          // Alert.alert(
          //   'E-mail de verificação enviado',
          //   'Um e-mail de verificação foi enviado para sua conta. Por favor, verifique seu e-mail para poder fazer login.'
          // );
          await addDoc(collection(db, "usuarios"), {
            NomeCompleto: nomeCompleto,
            Telefone: telefone,
            Email: email,
            uid: user.uid,
            imagem_perfil: imageUrl,
          });
          setIsLoading(false);
          // Redirecionar o usuário para a tela de login
          navigation.replace("Login");
        } catch (error) {
          if (error.code === "auth/email-already-in-use") {
            setError("O email já está associado a uma conta existente.");
          } else if (error.code === "auth/invalid-email") {
            setError("O email é inválido!");
          } else {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.error("Código do erro:", errorCode);
            console.error("Mensagem do erro:", errorMessage);
          }
        }
      } else {
        setError("A senha deve conter pelo menos 6 caracteres.");
      }
    } else {
      setError("Preencha todos os campos corretamente e confirme a senha.");
    }
  };

  return (
    <View style={styles.container}>
      {isLoading && <LoadingScreen />}
      <Text style={styles.heading}>Registre-se</Text>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <View style={styles.formGroup}>
        <TouchableOpacity onPress={handleImageUpload}>
          <View style={styles.imageContainer}>
            {localImage ? (
              <Image src={localImage} style={styles.image} />
            ) : (
              <Ionicons name="camera-outline" size={24} color="#9b9b9b" />
            )}
          </View>
        </TouchableOpacity>
        <TextInput
          placeholder="Nome Completo"
          value={nomeCompleto}
          onChangeText={setNomeCompleto}
          style={styles.input}
          placeholderTextColor="#9b9b9b"
        />
      </View>
      <View style={styles.formGroup}>
        <TextInput
          placeholder="Telefone"
          value={telefone}
          onChangeText={(input) => formatarTelefone(input)}
          style={styles.input}
          keyboardType="phone-pad"
          maxLength={15}
          placeholderTextColor="#9b9b9b"
        />
      </View>
      <View style={styles.formGroup}>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#9b9b9b"
        />
      </View>
      <View style={styles.formGroup}>
        <TextInput
          placeholder="Senha"
          value={senha}
          onChangeText={setSenha}
          style={styles.input}
          secureTextEntry={true}
          placeholderTextColor="#9b9b9b"
        />
      </View>
      <View style={styles.formGroup}>
        <TextInput
          placeholder="Confirmar Senha"
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
          style={styles.input}
          secureTextEntry={true}
          placeholderTextColor="#9b9b9b"
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={registrarUsuario}>
        <Text style={styles.buttonText}>Registrar</Text>
      </TouchableOpacity>
      <Text style={styles.loginText}>
        Já registrado?{" "}
        <Text
          style={styles.loginLink}
          onPress={() => navigation.navigate("Login")}
        >
          Faça o login.
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  errorText: {
    color: "red",
    marginBottom: 10,
    textAlign: "center",
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#222222",
    justifyContent: "center",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
    color: "#fff",
  },
  imageContainer: {
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  formGroup: {
    alignItems: "center",
    position: "relative",
    padding: 15,
    marginTop: 10,
    width: "100%",
  },
  input: {
    fontFamily: "sans-serif",
    width: "100%",
    borderBottomWidth: 2,
    borderBottomColor: "#9b9b9b",
    fontSize: 18,
    color: "#fff",
    padding: 7,
    backgroundColor: "transparent",
  },
  button: {
    backgroundColor: "#2ecc71",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    alignSelf: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  loginText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
  loginLink: {
    color: "#2ecc71",
    textDecorationLine: "underline",
  },
});

export default RegistroScreen;
