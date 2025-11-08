import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

export default function SugestaoScreen() {
  const [sugestao, setSugestao] = useState('');

  const enviarSugestao = () => {
    if (sugestao.trim() === '') {
      Alert.alert('Aviso', 'Por favor, escreva algo antes de enviar.');
      return;
    }

    Alert.alert('Obrigado!', 'Sua sugestão foi enviada com sucesso.');
    setSugestao('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Botão Voltar */}
      <TouchableOpacity style={styles.btnVoltar} onPress={() => router.push('/Home')}>
        <Ionicons name="arrow-back" size={22} color="#fff" />
        <Text style={styles.btnVoltarText}>Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Sua OPINIÃO importa!</Text>
      <Text style={styles.subtitle}>
        Sua sugestão é importante para trazermos melhorias benéficas!
      </Text>

      <Text style={styles.label}>Envie aqui sua sugestão</Text>
      <TextInput
        style={styles.textArea}
        multiline
        numberOfLines={5}
        placeholder="Escreva aqui sua sugestão/reclamação"
        placeholderTextColor="#555"
        value={sugestao}
        onChangeText={setSugestao}
      />

      <TouchableOpacity style={styles.btnEnviar} onPress={enviarSugestao}>
        <Text style={styles.btnEnviarText}>ENVIAR SUGESTÃO</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#1B1F27', // fundo escuro neutro como membros
    flexGrow: 1,
    alignItems: 'center',
  },
  btnVoltar: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 20,
    backgroundColor: '#4CE36C',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  btnVoltarText: {
    color: '#0B0B0B',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4CE36C', // verde neon como nomes
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#E1E1E6',
    marginBottom: 25,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#E1E1E6',
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  textArea: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#4CE36C',
    backgroundColor: '#1F3A37',
    borderRadius: 12,
    padding: 12,
    color: '#fff',
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  btnEnviar: {
    backgroundColor: '#4CE36C',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
  },
  btnEnviarText: {
    color: '#0B0B0B',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
