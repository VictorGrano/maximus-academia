import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../services/fireBaseConfig';
import { Ionicons } from '@expo/vector-icons';
<<<<<<< HEAD
import { useFocusEffect } from '@react-navigation/native';
=======
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335

const SettingsScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [imagem, setImagem] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [docId, setDocId] = useState(null);
  const [telefoneError, setTelefoneError] = useState(null);
  const [emailError, setEmailError] = useState(null);

<<<<<<< HEAD
  const loadUserData = async () => {
    try {
      const currentUser = await AsyncStorage.getItem('userToken');
      if (currentUser) {
        const uid = currentUser
        const q = query(collection(db, 'usuarios'), where('uid', '==', uid));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const userData = querySnapshot.docs[0].data();
          setDocId(querySnapshot.docs[0].id);
          setName(userData.NomeCompleto);
          setTelefone(userData.Telefone);
          setEmail(userData.Email);
          setImagem(userData.imagem_perfil || ''); // Defina uma imagem padrão se estiver vazia
        } else {
          console.log('Usuário não encontrado.');
        }
      }
    } catch (error) {
      console.log('Erro ao carregar dados do usuário:', error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadUserData();
    }, [])
  );
=======
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const currentUser = await AsyncStorage.getItem('userToken');
        if (currentUser) {
          const uid = currentUser
          const q = query(collection(db, 'usuarios'), where('uid', '==', uid));
          const querySnapshot = await getDocs(q);

          if (!querySnapshot.empty) {
            const userData = querySnapshot.docs[0].data();
            setDocId(querySnapshot.docs[0].id);
            setName(userData.NomeCompleto);
            setTelefone(userData.Telefone);
            setEmail(userData.Email);
            setImagem(userData.imagem_perfil);
          } else {
            console.log('Usuário não encontrado.');
          }
        }
      } catch (error) {
        console.log('Erro ao carregar dados do usuário:', error);
      }
    };

    loadUserData();
  }, []);
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335

  // Função para fazer logout
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userType');
      navigation.replace('Login'); // Redireciona para a tela de login após o logout
    } catch (error) {
      console.error('Erro ao realizar logout:', error);
    }
  };

  // Função para navegar para a tela de edição do perfil
  const handleEditProfile = () => {
    navigation.navigate('Profile');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleEditProfile}>
        <View style={styles.userDataContainer}>
<<<<<<< HEAD
          {imagem ? (
            <Image source={{ uri: imagem }} style={styles.userImage} />
          ) : (
            <Ionicons name="person-circle-outline" size={140} color="white" />
          )}
=======
          <Image source={{uri: imagem}} style={styles.userImage} />
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
          <Text style={styles.userName}>{name}</Text>
          <Text style={styles.userEmail}>{email}</Text>
          <Text style={styles.userPhoneNumber}>{telefone}</Text>
          <Ionicons name="create-outline" size={24} color="white" />
        </View>
      </TouchableOpacity>

      {/* Adicionar abas de configurações em forma de lista */}
      <ScrollView style={styles.settingsContainer}>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Sobre</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Feedback</Text>
        </TouchableOpacity>
<<<<<<< HEAD
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Compartilhar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
=======
        <TouchableOpacity style={styles.settingItem} >
          <Text style={styles.settingText}>Compartilhar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem} >
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
          <Text style={styles.settingText}>Ajuda e Suporte</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Desativar Conta</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleLogout} style={styles.logout}>
          <Text style={styles.logoutText}>Logout</Text>
<<<<<<< HEAD
          <Ionicons name="exit-outline" color={'white'} />
=======
          <Ionicons name='exit-outline' color={'white'}></Ionicons>
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222222',
    padding: 16,
  },
  userDataContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  userImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  userEmail: {
    fontSize: 16,
    color: 'white',
  },
  userPhoneNumber: {
    fontSize: 16,
    color: 'white',
  },
  settingsContainer: {
    marginTop: 20,
  },
  settingItem: {
    backgroundColor: '#333333',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  settingText: {
    color: 'white',
    fontSize: 16,
  },
  logout: {
    backgroundColor: 'red',
    alignItems: 'center',
    color: 'white',
    padding: 10,
    borderRadius: 10,
    flexDirection: 'row', // Alinha o ícone à direita do texto
    justifyContent: 'center', // Centraliza o conteúdo horizontalmente
  },
  logoutText: {
    color: 'white',
    marginRight: 10,
<<<<<<< HEAD
  },
=======
  }
>>>>>>> df60b6c2f5daa5d74340f22d24d654e287d24335
});

export default SettingsScreen;
