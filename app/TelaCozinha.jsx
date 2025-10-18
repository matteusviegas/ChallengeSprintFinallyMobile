import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TelaCozinha() {
  const [geladeiraAberta, setGeladeiraAberta] = useState(false);
  const [alimento, setAlimento] = useState('Ovos, Queijo, Leite');
  const [listaAlimentos, setListaAlimentos] = useState(['Ovos', 'Queijo', 'Leite']);

  const handleAdicionar = () => {
    if (alimento.trim() === '') {
      Alert.alert('Erro', 'Digite algum alimento!');
      return;
    }
    const novosItens = alimento.split(',').map((item) => item.trim()).filter(Boolean);
    setListaAlimentos([...listaAlimentos, ...novosItens]);
    Alert.alert('Adicionado', `Você adicionou: ${novosItens.join(', ')}`);
    setAlimento(''); // limpa o input
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.texto}>Conta pra gente:</Text>
        <Text style={styles.texto}>
          O que possui aí com você que queria montar uma RECEITA de acordo com o que BUSCA?
        </Text>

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
            <Text style={styles.titulo}>NA MINHA{"\n"}GELADEIRA TEM:</Text>
            <TextInput
              placeholder="Digite os alimentos separados por vírgula"
              value={alimento}
              onChangeText={setAlimento}
              style={styles.input}
              multiline={true}
            />
            <TouchableOpacity style={styles.botao} onPress={handleAdicionar}>
              <Text style={styles.botaoText}>Adicionar</Text>
            </TouchableOpacity>

            <View style={styles.listaAlimentos}>
              {listaAlimentos.map((item, index) => (
                <Text key={index} style={styles.itemLista}>• {item}</Text>
              ))}
            </View>
          </View>
        )}

        <View style={styles.botoesExtras}>
          <TouchableOpacity
            style={[styles.botaoExtra, styles.botaoComBorda]}
            onPress={() => Alert.alert('Camera', 'Abrir câmera')}
          >
            <Text style={styles.botaoText}>Habilitar Câmera</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.botaoExtra, styles.botaoComBorda]}
            onPress={() => router.push('/ListadePratos')}
          >
            <Text style={styles.botaoText}>Continuar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.botaoExtra, styles.botaoComBorda, { backgroundColor: '#888' }]}
            onPress={() => router.push('/Home')}
          >
            <Text style={styles.botaoText}>Voltar</Text>
          </TouchableOpacity>
        </View>
      </View>
    
    </ScrollView>
    
  );
}
const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#000',
    alignItems: 'center',
  },
  texto: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
    color: '#fff',
  },
  geladeira: {
    backgroundColor: '#2AAD7F',
    width: '99%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  geladeiraAberta: {
    backgroundColor: '#2AAD7F',
  },
  geladeiraText: {
    color: 'black',
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
  conteudoGeladeira: {
    width: '98%',
    backgroundColor: '#000',
    padding: 35,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#fff',
    backgroundColor: '#fff',
    width: '100%',
    borderRadius: 8,
    padding: 20,
    marginBottom: 10,
    color: '#000',
    fontFamily: 'Poopins',
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#2AAD7F',
    padding: 20,
    width: '79%',
    borderRadius: 8,
    marginVertical: 20,
    alignItems: 'center',
  },
  botaoText: {
    color: 'white',
    fontSize: 16,
  },
  listaAlimentos: {
    marginTop: 10,
    alignSelf: 'flex-start',
    width: '100%',
  },
  itemLista: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 4,
  },
  botoesExtras: {
    flexDirection: 'column',
    justifyContent: 'center',
    width: '95%',
    paddingHorizontal: 10,
    marginTop: 30,
  },
  botaoExtra: {
    marginVertical: 10,
    paddingVertical: 15,
    borderRadius: 33,
    alignItems: 'center',
    backgroundColor: '#2AAD7F',
  },
  botaoComBorda: {
    borderWidth: 2,
    borderColor: '#fff',
  },
  botaoVoltar: {
    marginVertical: 20,
    paddingVertical: 15,
    borderRadius: 33,
    alignItems: 'center',
    backgroundColor: '#888', // cinza
    borderWidth: 2,
    borderColor: '#fff',
  },
});
