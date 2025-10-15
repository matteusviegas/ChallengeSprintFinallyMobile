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
      <Text style={styles.texto}>Conta pra gente:</Text>
      <Text style={styles.texto}>O que possui aí com você que queria montar uma RECEITA de acordo com o que BUSCA?</Text>
      <Text style={styles.texto}>Na minha geladeira tem:</Text>

      <TouchableOpacity
        style={[styles.geladeira, geladeiraAberta && styles.geladeiraAberta]}
        onPress={() => setGeladeiraAberta(!geladeiraAberta)}
        activeOpacity={1}
      >
        <MaterialIcons name="kitchen" size={50} color="#fff" />
        <Text style={styles.geladeiraText}>
          {geladeiraAberta ? 'Fechar Geladeira' : 'Abrir Geladeira'}
        </Text>
      </TouchableOpacity>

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
        </View>
      )}

      {/* Botões extras - fora da geladeira, alinhados em linha */}
      <View style={styles.botoesExtras}>
        <TouchableOpacity
          style={[styles.botao, styles.botaoExtra]}
          onPress={() => Alert.alert('Camera', 'Abrir câmera')}
        >
          <Text style={styles.botaoText}>Câmera</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.botao, styles.botaoExtra]}
          onPress={() => Alert.alert('Documento', 'Selecionar documento')}
        >
          <Text style={styles.botaoText}>Documento</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.botao, styles.botaoExtra, { backgroundColor: '#888' }]}
          onPress={() => router.push('/')}
        >
          <Text style={styles.botaoText}>Voltar</Text>
        </TouchableOpacity>
      </View>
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
    marginBottom: 10,
    textAlign: 'center',
  },
  geladeira: {
    backgroundColor: '#2AAD7F',
    width: '80%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  geladeiraAberta: {
    backgroundColor: '#2AAD7F',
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
    marginBottom: 15,
  },
  titulo: {
    fontSize: 20,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#C7E8DD',
    backgroundColor: '#C7E8DD',
    width: '100%',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: '#2AAD7F',
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
    alignItems: 'center',
  },
  botaoText: {
    color: 'white',
    fontSize: 16,
  },
  botoesExtras: {
    flexDirection: 'col',
    justifyContent: 'space-between',
    width: '45%',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  botaoExtra: {
    flex: 1,
    marginHorizontal: 5,
  },
});
