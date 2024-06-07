import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth'; // Importe sendPasswordResetEmail
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { auth, db } from '../services/fireBaseConfig';
import { collection, query, where, getDocs } from 'firebase/firestore';
import LoadingScreen from './Loading';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true)
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
  
      if (user) {
          const uid = user.uid;
          if (uid) {
            const q = query(collection(db, 'personal'), where('id_personal', '==', uid));
            const qadmin = query(collection(db, 'admins'), where('uid_admin', '==', uid));
            const querySnapshot = await getDocs(q);
            const adminSnapshot = await getDocs(qadmin);
            if ((querySnapshot.docs.length > 0) && (adminSnapshot.docs.length > 0)) {
              await AsyncStorage.setItem('userToken', userCredential.user.uid);
              await AsyncStorage.setItem('userType', 'admin');
              setIsLoading(false);
              navigation.replace('UserScreen', { tipoUsuario: 'admin' });
            } else if ((querySnapshot.docs.length > 0) && (adminSnapshot.docs.length = 0)) {
              await AsyncStorage.setItem('userToken', userCredential.user.uid);
              await AsyncStorage.setItem('userType', 'personal');
              setIsLoading(false);
              navigation.replace('UserScreen', { tipoUsuario: 'personal' });
            }
            else {
              await AsyncStorage.setItem('userToken', userCredential.user.uid);
              await AsyncStorage.setItem('userType', 'usuario');
              setIsLoading(false);
              navigation.replace('UserScreen', { tipoUsuario: 'usuario' });
            }
          }}
        else {
          setIsLoading(false)
            Alert.alert(
            'E-mail não verificado',
            'Por favor, verifique seu e-mail antes de fazer login.'
          );
        }
    } catch (error) {
      setIsLoading(false);
      setLoginError('Credenciais inválidas. Verifique seu e-mail e senha.');
    }
  };

  const handleRegistro = async () => {
    navigation.navigate('Register');
  };

  const handleEsqueceuSenha = async () => {
    try {
      setIsLoading(true)
      await sendPasswordResetEmail(auth, email); // Envie o e-mail de recuperação
      setIsLoading(false);
      Alert.alert(
        'E-mail de recuperação enviado',
        'Um e-mail de recuperação de senha foi enviado para o seu endereço de e-mail registrado.'
      );
    } catch (error) {
      setIsLoading(false);
      if (error.code == 'auth/missing-email'){
        Alert.alert(
          'Erro ao enviar e-mail de recuperação',
          'Por favor, insira o email no campo de email para poder redefinir.'
        );
      }
      else{
        Alert.alert(
        'Erro ao enviar e-mail de recuperação',
        'Ocorreu um erro ao enviar o e-mail de recuperação. Por favor, tente novamente mais tarde.'
      );
      }
    }
  };

  if (isLoading) {
    return (
      <LoadingScreen></LoadingScreen>
    )
  }
  
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Bem-vindo! Faça o login abaixo.</Text>
      <View style={styles.formGroup}>
        <TextInput
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          style={styles.input}
          placeholderTextColor="#9b9b9b" // Cor do texto do placeholder
        />
      </View>
      <View style={styles.formGroup}>
        <TextInput
          placeholder="Senha"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          placeholderTextColor="#9b9b9b" // Cor do texto do placeholder
        />
      </View>
      {loginError && <Text style={styles.errorText}>{loginError}</Text>}
      <TouchableOpacity style={styles.buttonLogin} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonRegister} onPress={handleRegistro}>
        <Text style={styles.buttonText}>Registrar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleEsqueceuSenha}>
        <Text style={styles.forgotPasswordText}>Esqueceu a senha?</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  errorText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#222222', // Cor de fundo alterada para preto
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#ffffff', // Cor do texto alterada para branco
    textShadowRadius: 2,
  },
  formGroup: {
    position: 'relative',
    padding: 15,
    marginTop: 10,
    width: '100%',
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#9b9b9b',
    borderBottomWidth: 1,
    paddingLeft: 8,
    fontFamily: 'sans-serif',
    fontSize: 18,
    padding: 7,
    color: '#ffffff', // Cor do texto dentro do input alterada para branco
  },
  buttonLogin: {
    width: '100%',
    backgroundColor: '#2ecc71', // Cor do botão de login alterada para verde
    padding: 12,
    marginBottom: 16,
    borderRadius: 20, // Arredonda os cantos
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonRegister: {
    width: '100%',
    backgroundColor: '#2ecc71', // Cor do botão de registro alterada para verde
    padding: 12,
    borderRadius: 20, // Arredonda os cantos
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  forgotPasswordText:{
    color: '#2ecc71',
    textDecorationLine: 'underline',
  }
});

export default LoginScreen;
