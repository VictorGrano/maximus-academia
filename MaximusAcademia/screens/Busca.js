import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, Image, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../services/fireBaseConfig';
import { useNavigation } from '@react-navigation/native';
import { Button, Provider } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LoadingScreen from './Loading';

const ExerciseSearchScreen = () => {
    const [exercises, setExercises] = useState([]);
    const [filteredExercises, setFilteredExercises] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filters, setFilters] = useState({ bodyPart: '', equipment: '', secondaryMuscles: '' });
    const [isLoading, setIsLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const navigation = useNavigation();

    const filterOptions = {
        bodyParts: ["waist", "upper legs", "back", "chest", "lower legs", "cardio"],
        equipment: ["body weight", "cable", "leverage machine", "medicine ball", "band", "stability ball"],
        secondaryMuscles: ["hip flexors", "lower back", "obliques", "hamstrings", "glutes", "biceps", "triceps", "shoulders"]
    };

    useEffect(() => {
        getExercises();
    }, []);

    const getExercises = async () => {
        try {
            setIsLoading(true);
            setIsLoading(true);
            const exerciciosRef = collection(db, 'exercicios');
            const exerciciosSnapshot = await getDocs(exerciciosRef);
            const exerciciosData = exerciciosSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setExercises(exerciciosData);
            setFilteredExercises(exerciciosData);
            setIsLoading(false);
            setIsLoading(false);
        } catch (error) {
            console.error('Erro ao obter exercícios:', error);
        }
    };

    const handleSearch = (query) => {
        setSearchQuery(query);
        filterExercises(query, filters.bodyPart, filters.equipment, filters.secondaryMuscles);
    };

    const filterExercises = (query, bodyPart, equipment, secondaryMuscles) => {
        const filtered = exercises.filter(exercise =>
            (exercise.name && exercise.name.toLowerCase().includes(query.toLowerCase())) &&
            (bodyPart ? exercise.bodyPart === bodyPart : true) &&
            (equipment ? exercise.equipment === equipment : true) &&
            (secondaryMuscles ? exercise.secondaryMuscles.includes(secondaryMuscles) : true)
        );
        setFilteredExercises(filtered);
    };

    const handleFilterChange = (type, value) => {
        const newFilters = { ...filters, [type]: value };
        setFilters(newFilters);
        filterExercises(searchQuery, newFilters.bodyPart, newFilters.equipment, newFilters.secondaryMuscles);
    };

    const handleClearFilters = () => {
        setFilters({ bodyPart: '', equipment: '', secondaryMuscles: '' });
        setFilteredExercises(exercises);
    };

    const handleExercisePress = (exercise) => {
        navigation.navigate('Detalhe Exercicio', { exercise });
    };

    const renderExerciseItem = ({ item }) => (
        <TouchableOpacity onPress={() => handleExercisePress(item)} style={styles.exerciseCard}>
            <Image source={{ uri: item.gifUrl }} style={styles.exerciseImage} />
            <Text style={styles.exerciseName}>{item.name}</Text>
            <Text style={styles.exerciseMuscle}>{item.bodyPart}</Text>
        </TouchableOpacity>
    );

    if (isLoading) {
        return <LoadingScreen />;
    }

    return (
        <Provider>
            <View style={styles.container}>
                <View style={styles.searchContainer}>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Pesquisar exercícios..."
                        placeholderTextColor="#999"
                        onChangeText={handleSearch}
                        value={searchQuery}
                    />
                    <TouchableOpacity
                        onPress={() => setModalVisible(true)}
                        style={styles.filterButton}
                    >
                        <Icon name="filter-list" size={20} color="#fff" />
                        <Text style={styles.filterButtonText}>Filtrar</Text>
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={filteredExercises}
                    renderItem={renderExerciseItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContainer}
                    numColumns={2}
                />

                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => {
                        setModalVisible(!modalVisible);
                    }}
                >
                    <View style={styles.modalContainer}>
                        <View style={styles.modalView}>
                            <ScrollView>
                                <Text style={styles.modalTitle}>Filtrar Exercícios</Text>
                                <Text style={styles.modalSubtitle}>Parte do Corpo</Text>
                                {filterOptions.bodyParts.map((bodyPart) => (
                                    <TouchableOpacity
                                        key={bodyPart}
                                        onPress={() => handleFilterChange('bodyPart', bodyPart)}
                                        style={[styles.modalButton, filters.bodyPart === bodyPart && styles.modalButtonActive]}
                                    >
                                        <Text style={styles.modalButtonText}>{bodyPart}</Text>
                                    </TouchableOpacity>
                                ))}
                                <Text style={styles.modalSubtitle}>Equipamento</Text>
                                {filterOptions.equipment.map((equipment) => (
                                    <TouchableOpacity
                                        key={equipment}
                                        onPress={() => handleFilterChange('equipment', equipment)}
                                        style={[styles.modalButton, filters.equipment === equipment && styles.modalButtonActive]}
                                    >
                                        <Text style={styles.modalButtonText}>{equipment}</Text>
                                    </TouchableOpacity>
                                ))}
                                <Text style={styles.modalSubtitle}>Músculos Secundários</Text>
                                {filterOptions.secondaryMuscles.map((muscle) => (
                                    <TouchableOpacity
                                        key={muscle}
                                        onPress={() => handleFilterChange('secondaryMuscles', muscle)}
                                        style={[styles.modalButton, filters.secondaryMuscles === muscle && styles.modalButtonActive]}
                                    >
                                        <Text style={styles.modalButtonText}>{muscle}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                            <TouchableOpacity
                                onPress={handleClearFilters}
                                style={[styles.modalCloseButton, { backgroundColor: '#e74c3c' }]}
                            >
                                <Text style={styles.modalCloseButtonText}>Limpar Filtros</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => setModalVisible(false)}
                                style={[styles.modalCloseButton, { backgroundColor: '#2ecc71' }]}
                            >
                                <Text style={styles.modalCloseButtonText}>Fechar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </View>
        </Provider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#222222',
        paddingHorizontal: 10,
        paddingTop: 20,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    searchInput: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        color: '#fff',
        flex: 1,
        marginRight: 10,
        backgroundColor: '#333',
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#2ecc71',
        padding: 8,
        borderRadius: 20,
    },
    filterButtonText: {
        color: '#fff',
        marginLeft: 5,
    },
    listContainer: {
        paddingBottom: 20,
    },
    exerciseCard: {
        flex: 1,
        margin: 5,
        padding: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        backgroundColor: '#333',
        width: '48%',
    },
    exerciseImage: {
        width: '100%',
        height: 150,
        marginBottom: 10,
        borderRadius: 5,
    },
    exerciseName: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
        color: '#fff'
    },
    exerciseMuscle: {
        fontSize: 14,
        color: '#aaa',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.8)',
    },
    modalView: {
        margin: 20,
        backgroundColor: '#333',
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        width: '70%',
        height: '70%',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#fff',
    },
    modalSubtitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 5,
        color: '#fff',
    },
    modalButton: {
        marginBottom: 5,
        width: '100%',
        padding: 10,
        borderRadius: 5,
        backgroundColor: '#444',
        alignItems: 'center',
    },
    modalButtonActive: {
        backgroundColor: '#2ecc71',
    },
    modalButtonText: {
        color: '#fff',
    },
    modalCloseButton: {
        marginTop: 20,
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        width: '100%',
    },
    modalCloseButtonText: {
        color: '#fff',
    },
});

export default ExerciseSearchScreen;
