import React from 'react';
import { ScrollView, StyleSheet, Text, View, Image } from 'react-native';

const ExerciseDetailScreen = ({ route }) => {
    const { exercise } = route.params;

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.card}>
                <View style={styles.imageContainer}>
                    {exercise.gifUrl ? (
                        <Image style={styles.exerciseImage} source={{ uri: exercise.gifUrl }} />
                    ) : (
                        <Text style={styles.noImageText}>Imagem não disponível</Text>
                    )}
                </View>
                <View style={styles.content}>
                    <Text style={styles.label}>Nome do Exercício:</Text>
                    <Text style={styles.text}>{exercise.name}</Text>
                    
                    <Text style={styles.label}>Parte do Corpo:</Text>
                    <Text style={styles.text}>{exercise.bodyPart}</Text>

                    <Text style={styles.label}>Equipamento:</Text>
                    <Text style={styles.text}>{exercise.equipment}</Text>

                    <Text style={styles.label}>Alvo:</Text>
                    <Text style={styles.text}>{exercise.target}</Text>

                    <Text style={styles.label}>Músculos Secundários:</Text>
                    {exercise.secondaryMuscles.map((musculo, index) => (
                        <Text key={index} style={styles.text}>
                            {musculo}
                        </Text>
                    ))}

                    <Text style={styles.label}>Instruções:</Text>
                    {exercise.instructions.map((instruction, index) => (
                        <Text key={index} style={styles.text}>
                            {index + 1}. {instruction}
                        </Text>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#222222',
        paddingTop: 20,
        paddingBottom: 60,
        paddingHorizontal: 20,
    },
    card: {
        backgroundColor: '#333333',
        borderRadius: 10,
        marginBottom: 20,
        overflow: 'hidden',
    },
    imageContainer: {
        alignItems: 'center',
    },
    exerciseImage: {
        width: 400,
        height: 400,
    },
    noImageText: {
        color: '#fff',
        fontSize: 18,
        textAlign: 'center',
        marginTop: 20,
    },
    content: {
        padding: 20,
    },
    label: {
        fontSize: 18,
        marginBottom: 8,
        color: '#2ecc71',
    },
    text: {
        fontSize: 16,
        marginBottom: 8,
        color: '#FFFFFF',
    },
});

export default ExerciseDetailScreen;
