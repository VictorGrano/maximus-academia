import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share } from 'react-native';

const CompartilharScreen = () => {
  const handleShare = async () => {
    try {
      const result = await Share.share({
        message: 'Confira este aplicativo incrível!',
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log('Compartilhado com sucesso');
        } else {
          console.log('Compartilhado com sucesso');
        }
      } else if (result.action === Share.dismissedAction) {
        console.log('Compartilhamento cancelado');
      }
    } catch (error) {
      console.error('Erro ao compartilhar:', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleShare}>
        <View style={styles.button}>
          <Text style={styles.buttonText}>Compartilhar aplicativo</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
});

export default CompartilharScreen;
