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
          <MaterialIcons name="kitchen" size={48} color="#4CE36C" />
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
                placeholderTextColor="#9aa7a0"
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
            activeOpacity={0.85}
          >
            <Text style={styles.botaoText}>Habilitar Câmera</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botaoExtra, styles.botaoComBorda]}
            onPress={() => router.push('/ListadePratos')}
            activeOpacity={0.85}
          >
            <Text style={styles.botaoText}>Continuar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botaoExtra, styles.botaoVoltar]}
            onPress={() => router.push('/Home')}
            activeOpacity={0.85}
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
    backgroundColor: '#0B0B0B',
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
    color: '#E1E1E6',
    marginVertical: 8,
  },

  /* GELADEIRA (agora com tom escuro e acento verde) */
  geladeira: {
    backgroundColor: '#111',         // fundo escuro (mesma vibe dos cards de pratos)
    width: '95%',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginVertical: 15,
    borderWidth: 1,
    borderColor: 'rgba(76,227,108,0.08)', // leve contorno verde translúcido
  },
  geladeiraText: {
    color: '#4CE36C',                // texto em verde neon (chama atenção)
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
    textAlign: 'center',
  },

  /* CONTEÚDO EXPANDIDO (input + lista) */
  conteudoGeladeira: {
    width: '95%',
    backgroundColor: '#111',        // mantém o bloco escuro
    borderRadius: 15,
    marginVertical: 15,
    overflow: 'hidden',
  },
  conteudoCentralizado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 15,
  },
  titulo: {
    fontSize: 20,
    fontWeight: '700',
    color: '#E1E1E6',
    textAlign: 'center',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#2EE6A4',        // borda suave verde
    backgroundColor: '#1F3A37',    // fundo do input escuro (não branco)
    width: '90%',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    color: '#E1E1E6',
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#4CE36C',    // botão verde claro (acento)
    padding: 14,
    width: '70%',
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  botaoText: {
    color: '#0B0B0B',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  listaAlimentos: {
    width: '90%',
    alignItems: 'flex-start',
    marginTop: 6,
  },
  itemLista: {
    color: '#E1E1E6',
    fontSize: 16,
    marginBottom: 6,
  },

  /* BOTOES EXTRAS - ESCUROS, ACENTO VERDE */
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
    backgroundColor: '#111',        // fundo escuro (para combinar com os cards)
    marginVertical: 8,
  },
  botaoComBorda: {
    borderWidth: 2,
    borderColor: '#4CE36C',        // borda verde neon
  },
  botaoVoltar: {
    backgroundColor: '#2E8B57',    // verde mais escuro para diferenciar o voltar
    borderWidth: 2,
    borderColor: '#2E8B57',
  },
});
