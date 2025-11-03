import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const pratos = [
  {
    id: 1,
    nome: 'Bolo de Caneca',
    imagem: 'https://img.cybercook.com.br/receitas/740/bolo-de-caneca.jpg',
    ingredientes: [
      '1 ovo',
      '4 colheres (sopa) de leite',
      '3 colheres (sopa) de óleo',
      '2 colheres (sopa) de açúcar',
      '2 colheres (sopa) de achocolatado',
      '4 colheres (sopa) de farinha de trigo',
      '1/2 colher (chá) de fermento',
    ],
    instrucoes: [
      'Pegue uma caneca grande (mínimo 300 ml).',
      'Coloque o ovo e bata bem com um garfo.',
      'Adicione o leite, óleo e açúcar. Misture.',
      'Junte o chocolate e a farinha. Misture.',
      'Adicione o fermento e mexa levemente.',
      'Leve ao micro-ondas por 1:30 a 2 minutos.',
    ],
  },
  {
    id: 2,
    nome: 'Omelete Simples',
    imagem: 'https://www.receiteria.com.br/wp-content/uploads/omelete-simples-00.jpg',
    ingredientes: ['2 ovos', '1 pitada de sal', 'Queijo a gosto', 'Orégano'],
    instrucoes: [
      'Bata os ovos com o sal.',
      'Adicione queijo e orégano.',
      'Aqueça a frigideira.',
      'Despeje a mistura e doure dos dois lados.',
    ],
  },
  {
    id: 3,
    nome: 'Tapioca com Queijo',
    imagem: 'https://guiadacozinha.com.br/wp-content/uploads/2021/12/tapioca-com-queijo.jpg',
    ingredientes: ['2 colheres (sopa) de goma de tapioca', 'Queijo coalho ou mussarela'],
    instrucoes: [
      'Aqueça a frigideira.',
      'Espalhe a goma.',
      'Quando firmar, adicione o queijo.',
      'Dobre e sirva quente.',
    ],
  },
  {
    id: 4,
    nome: 'Macarrão de Panela',
    imagem: 'https://www.receiteria.com.br/wp-content/uploads/macarrao-de-panela-de-pressao-00.jpg',
    ingredientes: ['1 xícara de macarrão', 'Água', 'Sal', 'Molho de tomate'],
    instrucoes: [
      'Cozinhe o macarrão com sal.',
      'Escorra e adicione o molho.',
      'Sirva com queijo se quiser.',
    ],
  },
  {
    id: 5,
    nome: 'Pão com Ovo',
    imagem: 'https://static.itdg.com.br/images/auto-auto/32ccf77b770875da2b10f66496b894d7/pao-com-ovo.jpg',
    ingredientes: ['2 fatias de pão', '1 ovo', 'Manteiga ou margarina'],
    instrucoes: [
      'Frite o ovo com manteiga.',
      'Toste o pão na frigideira.',
      'Monte e aproveite!',
    ],
  },
];

export default function ListaDePratos() {
  const [selecionado, setSelecionado] = useState(null);
  const screenWidth = Dimensions.get('window').width;

  // Refs de animação
  const animatedHeights = useRef(pratos.map(() => new Animated.Value(0))).current;

  const togglePrato = (id) => {
    const index = pratos.findIndex((p) => p.id === id);

    if (selecionado === id) {
      // fechar
      Animated.timing(animatedHeights[index], {
        toValue: 0,
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start();
      setSelecionado(null);
    } else {
      // fechar outro aberto
      if (selecionado !== null) {
        const prevIndex = pratos.findIndex((p) => p.id === selecionado);
        Animated.timing(animatedHeights[prevIndex], {
          toValue: 0,
          duration: 300,
          easing: Easing.out(Easing.ease),
          useNativeDriver: false,
        }).start();
      }
      // abrir novo
      Animated.timing(animatedHeights[index], {
        toValue: 180, // altura do detalhe
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start();
      setSelecionado(id);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      bounces={true}
    >
      <Text style={styles.tituloGeral}>Receitas da Geladeira</Text>
      <Text style={styles.titulo}>Escolha um prato:</Text>

      <View style={styles.lista}>
        {pratos.map((prato, index) => (
          <TouchableOpacity
            key={prato.id}
            style={[
              styles.card,
              {
                shadowOpacity: selecionado === prato.id ? 0.5 : 0.2,
                transform: [{ scale: selecionado === prato.id ? 1.02 : 1 }],
              },
            ]}
            onPress={() => togglePrato(prato.id)}
            activeOpacity={0.9}
          >
            <Image
              source={{ uri: prato.imagem }}
              style={[styles.imagem, { width: screenWidth - 40 }]}
            />
            <Text style={styles.nome}>{prato.nome}</Text>

            <Animated.View
              style={[
                styles.detalhes,
                { height: animatedHeights[index], overflow: 'hidden' },
              ]}
            >
              <Text style={styles.subtitulo}>Ingredientes:</Text>
              {prato.ingredientes.map((item, idx) => (
                <Text key={idx} style={styles.textoItem}>{item}</Text>
              ))}
              <Text style={styles.subtitulo}>Modo de preparo:</Text>
              {prato.instrucoes.map((item, idx) => (
                <Text key={idx} style={styles.textoItem}>{idx + 1}. {item}</Text>
              ))}
            </Animated.View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.botaoExtra, styles.botaoComBorda]}
        onPress={() => router.push('/')}
      >
        <Text style={styles.botaoText}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: '#0B0B0B',
    alignItems: 'center',
    paddingBottom: 50,
  },
  tituloGeral: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#4CE36C',
    marginBottom: 15,
    textAlign: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#fff',
    textAlign: 'center',
  },
  lista: {
    width: '100%',
  },
  card: {
    width: '100%',
    backgroundColor: '#111',
    borderRadius: 15,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 6,
  },
  imagem: {
    height: 200,
    resizeMode: 'cover',
    borderRadius: 12,
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 12,
    textAlign: 'center',
    backgroundColor: '#4CE36C',
    color: '#0B0B0B',
    width: '100%',
  },
  detalhes: {
    paddingHorizontal: 15,
    backgroundColor: '#111',
    width: '100%',
  },
  subtitulo: {
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
    color: '#4CE36C',
    fontSize: 17,
  },
  textoItem: {
    fontSize: 16,
    marginBottom: 5,
    color: '#E1E1E6',
    textAlign: 'left',
  },
  botaoExtra: {
    width: '80%',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    backgroundColor: '#4CE36C',
    marginVertical: 15,
  },
  botaoComBorda: {
    borderWidth: 2,
    borderColor: '#fff',
  },
  botaoText: {
    color: '#0B0B0B',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
