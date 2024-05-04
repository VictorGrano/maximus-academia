import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { auth, db } from '../services/fireBaseConfig';
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth'; // Importe sendEmailVerification
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';

const RegistroScreen = () => {
  const navigation = useNavigation();
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [error, setError] = useState('');
  const inputRefs = useRef([]);

  const formatarTelefone = (input) => {
    const cleaned = ('' + input).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{0,2})(\d{0,5})(\d{0,4})$/);
    if (match) {
      setTelefone(!match[2] ? match[1] : '(' + match[1] + ') ' + match[2] + (match[3] ? '-' + match[3] : ''));
    }
  };

  const verificarTelefoneExistente = async (telefone) => {
    const telefoneQuery = query(collection(db, 'usuarios'), where('Telefone', '==', telefone));
    const telefoneSnapshot = await getDocs(telefoneQuery);
    return !telefoneSnapshot.empty;
  };

  const registrarUsuario = async () => {
    if (email && senha && nomeCompleto && telefone && senha === confirmarSenha) {
      if (senha.length >= 6) {
        try {
          const telefoneExistente = await verificarTelefoneExistente(telefone);
          if (telefoneExistente) {
            setError('Este telefone já está associado a uma conta existente.');
            return;
          }
  
          const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
          const user = userCredential.user;

<<<<<<< HEAD
          // // Enviar e-mail de verificação
          // await sendEmailVerification(user);
          // Alert.alert(
          //   'E-mail de verificação enviado',
          //   'Um e-mail de verificação foi enviado para sua conta. Por favor, verifique seu e-mail para poder fazer login.'
          // );
=======
          // Enviar e-mail de verificação
          await sendEmailVerification(user);
          Alert.alert(
            'E-mail de verificação enviado',
            'Um e-mail de verificação foi enviado para sua conta. Por favor, verifique seu e-mail para poder fazer login.'
          );
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335

          // Salvar outros detalhes do usuário no Firestore
          await addDoc(collection(db, 'usuarios'), {
            NomeCompleto: nomeCompleto,
            Telefone: telefone,
            Email: email,
            uid: user.uid,
          });
          
          // Redirecionar o usuário para a tela de login
          navigation.replace('Login');
        } catch (error) {
          if (error.code === 'auth/email-already-in-use') {
            setError('O email já está associado a uma conta existente.');
          } else if (error.code === 'auth/invalid-email') {
            setError('O email é inválido!');
          } else {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.error('Código do erro:', errorCode);
            console.error('Mensagem do erro:', errorMessage);
          }
        }
      } else {
        setError('A senha deve conter pelo menos 6 caracteres.');
      }
    } else {
      setError('Preencha todos os campos corretamente e confirme a senha.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Registre-se</Text>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <View style={styles.formGroup}>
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
      <Text style={styles.loginText}>Já registrado? <Text style={styles.loginLink} onPress={() => navigation.navigate('Login')}>Faça o login.</Text></Text>
    </View>
  );
};

const styles = StyleSheet.create({
  errorText: {
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#222222',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#fff',
  },
  formGroup: {
    position: 'relative',
    padding: 15,
    marginTop: 10,
    width: '100%',
  },
  input: {
    fontFamily: 'sans-serif',
    width: '100%',
    borderBottomWidth: 2,
    borderBottomColor: '#9b9b9b',
    fontSize: 18,
    color: '#fff',
    padding: 7,
    backgroundColor: 'transparent',
  },
  button: {
    backgroundColor: '#2ecc71',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
  loginLink: {
    color: '#2ecc71',
    textDecorationLine: 'underline',
  },
});

export default RegistroScreen;