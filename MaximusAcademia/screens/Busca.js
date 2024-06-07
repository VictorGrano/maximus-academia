import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, Image } from 'react-native';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../services/fireBaseConfig'; // Certifique-se de importar o arquivo de configuração do Firebase
import LoadingScreen from './Loading';

const ExerciseSearchScreen = () => {
    const [exercises, setExercises] = useState([]);
    const [filteredExercises, setFilteredExercises] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        getExercises();
    }, []);

    const getExercises = async () => {
        try {
            setIsLoading(true);
            const exerciciosRef = collection(db, 'exercicios');
            const exerciciosSnapshot = await getDocs(exerciciosRef);
            const exerciciosData = exerciciosSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setExercises(exerciciosData);
            setFilteredExercises(exerciciosData);
            setIsLoading(false);
        } catch (error) {
            console.error('Erro ao obter exercícios:', error);
        }
    };

    const handleSearch = (query) => {
        setSearchQuery(query);
        const filtered = exercises.filter(exercise =>
            exercise.nomeExercicio.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredExercises(filtered);
    };

    const renderExerciseItem = ({ item }) => (
        <View style={styles.exerciseCard}>
            <Image source={{ uri: item.urlImagem }} style={styles.exerciseImage} />
            <Text style={styles.exerciseName}>{item.nomeExercicio}</Text>
            <Text style={styles.exerciseMuscle}>{item.parteDoCorpo}</Text>
        </View>
    );

    if (isLoading) {
        return (
            <LoadingScreen></LoadingScreen>
        )
    }
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.searchInput}
                placeholder="Pesquisar exercícios..."
                onChangeText={handleSearch}
                value={searchQuery}
            />
            <FlatList
                data={filteredExercises}
                renderItem={renderExerciseItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContainer}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#222222',
        paddingHorizontal: 20,
        paddingTop: 40,
    },
    searchInput: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 20,
    },
    listContainer: {
        paddingBottom: 20,
    },
    exerciseCard: {
        marginBottom: 20,
        padding: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
    },
    exerciseImage: {
        width: '100%',
        height: 200,
        marginBottom: 10,
        borderRadius: 5,
    },
    exerciseName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
        color: '#fff'
    },
    exerciseMuscle: {
        fontSize: 16,
        color: '#666',
    },
});

export default ExerciseSearchScreen;
