import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Easing, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TelaCozinha() {
  const [geladeiraAberta, setGeladeiraAberta] = useState(false);
  const [alimento, setAlimento] = useState('');
  const [listaAlimentos, setListaAlimentos] = useState(['Ovos', 'Queijo', 'Leite']);

  const alturaAnimada = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(alturaAnimada, {
      toValue: geladeiraAberta ? 350 : 0, // altura maior para input + lista
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, [geladeiraAberta]);

  const handleAdicionar = () => {
    if (!alimento.trim()) {
      Alert.alert('Erro', 'Digite algum alimento!');
      return;
    }
    const novosItens = alimento.split(',').map((item) => item.trim()).filter(Boolean);
    setListaAlimentos([...listaAlimentos, ...novosItens]);
    Alert.alert('Adicionado', `Você adicionou: ${novosItens.join(', ')}`);
    setAlimento('');
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.texto}>Conta pra gente:</Text>
        <Text style={styles.texto}>
          O que você tem aí para montar uma receita de acordo com o que busca?
        </Text>

        <TouchableOpacity
          style={styles.geladeira}
          onPress={() => setGeladeiraAberta(!geladeiraAberta)}
          activeOpacity={0.8}
        >
          <MaterialIcons name="kitchen" size={50} color="#fff" />
          <Text style={styles.geladeiraText}>
            {geladeiraAberta ? 'Fechar Geladeira' : 'Abrir Geladeira'}
          </Text>
        </TouchableOpacity>

        <Animated.View style={[styles.conteudoGeladeira, { height: alturaAnimada }]}>
          {geladeiraAberta && (
            <View style={styles.conteudoCentralizado}>
              <Text style={styles.titulo}>NA MINHA GELADEIRA TEM:</Text>
              <TextInput
                placeholder="Digite os alimentos separados por vírgula"
                value={alimento}
                onChangeText={setAlimento}
                style={styles.input}
                multiline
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
        </Animated.View>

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
            style={[styles.botaoExtra, { backgroundColor: '#888', borderWidth: 2, borderColor: '#fff' }]}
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '100%',
    padding: 20,
    backgroundColor: '#0B0B0B',
    alignItems: 'center',
  },
  texto: {
    fontSize: 20,
    textAlign: 'center',
    color: '#F5F5F5',
    marginVertical: 8,
  },
  geladeira: {
    backgroundColor: '#1ABC9C',
    width: '95%',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginVertical: 15,
  },
  geladeiraText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  conteudoGeladeira: {
    width: '95%',
    backgroundColor: '#111',
    borderRadius: 15,
    marginVertical: 15,
    overflow: 'hidden',
  },
  conteudoCentralizado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#fff',
    backgroundColor: '#fff',
    width: '90%',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    color: '#000',
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#1ABC9C',
    padding: 15,
    width: '70%',
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  botaoText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  listaAlimentos: {
    width: '90%',
    alignItems: 'center',
  },
  itemLista: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 5,
  },
  botoesExtras: {
    width: '95%',
    marginTop: 20,
    alignItems: 'center',
  },
  botaoExtra: {
    width: '80%',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    backgroundColor: '#1ABC9C',
    marginVertical: 8,
  },
  botaoComBorda: {
    borderWidth: 2,
    borderColor: '#fff',
  },
});
