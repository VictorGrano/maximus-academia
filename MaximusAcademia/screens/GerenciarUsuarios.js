import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { db } from '../services/fireBaseConfig';
import { collection, getDocs } from 'firebase/firestore';

const GerenciarUsuariosScreen = () => {
    const navigation = useNavigation();
    const [usuarios, setUsuarios] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [selectedUserName, setSelectedUserName] = useState('');
    const [uid, setUid] = useState('');

    useEffect(() => {
        const fetchUsuarios = async () => {
            try {
                const usuariosCollection = collection(db, 'usuarios');
                const usuariosQuerySnapshot = await getDocs(usuariosCollection);
                const usuariosArray = [];

                usuariosQuerySnapshot.forEach((doc) => {
                    const usuario = doc.data();
                    usuario.id = doc.id;
                    usuariosArray.push(usuario);
                });

                // Ordenar o array por NomeCompleto em ordem alfabética
                usuariosArray.sort((a, b) => a.NomeCompleto.localeCompare(b.NomeCompleto));

                setUsuarios(usuariosArray);
            } catch (error) {
                console.error('Erro ao buscar usuários:', error);
            }
        };

        fetchUsuarios();
    }, []);

    const handleUserSelection = (selectedUser) => {
        setUid(selectedUser.uid);
        setSelectedUserName(selectedUser);
        navigation.navigate('Detalhes Usuario', { uid: selectedUser.uid });
    };

    const renderUserCard = ({ item }) => {
        return (
            <TouchableOpacity onPress={() => handleUserSelection(item)}>
                <View style={styles.userCard}>
                    <Text style={styles.userName}>{item.NomeCompleto}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Selecionar Usuário</Text>
            <TextInput
                placeholder="Buscar Usuário"
                value={selectedUserName ? selectedUserName.NomeCompleto : searchText}
                onChangeText={(text) => {
                    setSearchText(text);
                }}
                style={styles.input}
                placeholderTextColor="#fff" // Cor do texto de placeholder
            />
            <FlatList
                data={usuarios.filter((usuario) =>
                    usuario.NomeCompleto.toLowerCase().includes(searchText.toLowerCase())
                )}
                keyExtractor={(item) => item.id}
                renderItem={renderUserCard}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#222222', // Fundo escuro
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#fff', // Cor do texto
        textAlign: 'center',
    },
    input: {
        height: 40,
        borderColor: '#2ecc71', // Cor da borda da busca
        borderWidth: 1,
        marginBottom: 16,
        paddingLeft: 8,
        color: '#fff', // Cor do texto da busca
    },
    userCard: {
        marginBottom: 16,
        width: '100%',
        alignItems: 'center',
        backgroundColor: '#2ecc71', // Cor de fundo do card do usuário
        padding: 12,
        borderRadius: 8,
        elevation: 4,
    },
    userName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff', // Cor do texto do nome do usuário
    },
});

export default GerenciarUsuariosScreen;
