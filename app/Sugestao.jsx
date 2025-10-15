import { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput } from 'react-native';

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
      <Text style={styles.title}>Sua OPINIÃO importa!</Text>
      <Text style={styles.subtitle}>
        Sua sugestão é importante para trazermos melhorias benéficas!
      </Text>

      <Text style={styles.label}>Escreva aqui sua sugestão/reclamação:</Text>
      <TextInput
        style={styles.textArea}
        multiline
        numberOfLines={5}
        placeholder="Digite sua sugestão aqui..."
        value={sugestao}
        onChangeText={setSugestao}
      />

      <Button title="ENVIAR SUGESTÃO" onPress={enviarSugestao} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#e3f2fd',
    flexGrow: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1565c0',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#90caf9',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    textAlignVertical: 'top', 
    marginBottom: 20,
  },
});
