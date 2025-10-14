import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TelaCozinha() {
  const [geladeiraAberta, setGeladeiraAberta] = useState(false);
  const [alimento, setAlimento] = useState('');

  const handleAdicionar = () => {
    if (alimento.trim() === '') {
      Alert.alert('Erro', 'Digite algum alimento!');
      return;
    }
    Alert.alert('Adicionado', `Você adicionou: ${alimento}`);
    setAlimento('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Bem-vindo à sua cozinha! Aqui você pode controlar seus alimentos.</Text>

      {/* Geladeira */}
      <TouchableOpacity
        style={[styles.geladeira, geladeiraAberta && styles.geladeiraAberta]}
        onPress={() => setGeladeiraAberta(!geladeiraAberta)}
      >
        <MaterialIcons name="kitchen" size={50} color="#fff" />
        <Text style={styles.geladeiraText}>{geladeiraAberta ? 'Fechar Geladeira' : 'Abrir Geladeira'}</Text>
      </TouchableOpacity>

      {/* Conteúdo da geladeira */}
      {geladeiraAberta && (
        <View style={styles.conteudoGeladeira}>
          <Text style={styles.titulo}>Adicionar alimento</Text>
          <TextInput
            placeholder="Digite o alimento"
            value={alimento}
            onChangeText={setAlimento}
            style={styles.input}
          />
          <TouchableOpacity style={styles.botao} onPress={handleAdicionar}>
            <Text style={styles.botaoText}>Adicionar</Text>
          </TouchableOpacity>

          <View style={styles.botoesExtras}>
            <TouchableOpacity style={styles.botao} onPress={() => Alert.alert('Camera', 'Abrir câmera')}>
              <Text style={styles.botaoText}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botao} onPress={() => Alert.alert('Documento', 'Selecionar documento')}>
              <Text style={styles.botaoText}>Documento</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={[styles.botao, { backgroundColor: '#888' }]} onPress={() => router.push('/')}>
            <Text style={styles.botaoText}>Voltar ao Menu</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  texto: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  geladeira: {
    backgroundColor: '#3D85C6',
    width: '80%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  geladeiraAberta: {
    backgroundColor: '#6FA8DC',
  },
  geladeiraText: {
    color: 'white',
    marginTop: 10,
    fontSize: 16,
  },
  conteudoGeladeira: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 20,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    width: '100%',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: '#3D85C6',
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
    width: '100%',
    alignItems: 'center',
  },
  botaoText: {
    color: 'white',
    fontSize: 16,
  },
  botoesExtras: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
});
