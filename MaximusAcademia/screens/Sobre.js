import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const SobreScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre a Aplicação</Text>
      <Image
        source={{ uri: 'https://example.com/logo.png' }} // Substitua pela URL do logotipo da sua aplicação
        style={styles.logo}
      />
      <Text style={styles.text}>
        Bem-vindo à nossa aplicação! Esta plataforma foi desenvolvida para proporcionar uma interação eficiente entre usuários e oferecer uma série de funcionalidades úteis para gerenciar suas atividades e necessidades.
      </Text>
      <Text style={styles.subTitle}>Funcionalidades:</Text>
      <Text style={styles.text}>
        - Gerenciamento de usuários e personal trainers
        {'\n'}- Controle de mensalidades e pagamentos
        {'\n'}- Criação e acompanhamento de treinos personalizados
        {'\n'}- E muito mais!
      </Text>
      <Text style={styles.subTitle}>Nossa Missão:</Text>
      <Text style={styles.text}>
        Facilitar a vida dos usuários, proporcionando uma plataforma completa e intuitiva que atende às suas necessidades diárias de forma prática e eficiente.
      </Text>
      <Text style={styles.subTitle}>Informações da Versão:</Text>
      <Text style={styles.text}>
        Versão: 1.0.0
      </Text>
      <Text style={styles.subTitle}>Contato:</Text>
      <Text style={styles.text}>
        Se você tiver qualquer dúvida ou feedback sobre o desenvolvimento do app, por favor, entre em contato conosco:
        {'\n'}Email: victordgrano@gmail.com
        {'\n'}Telefone: (17) 99671-5613
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222222',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2ecc71',
    marginBottom: 20,
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2ecc71',
    marginBottom: 10,
  },
  text: {
    color: 'white',
    fontSize: 16,
    marginBottom: 15,
    lineHeight: 22,
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 20,
  },
});

export default SobreScreen;
