import { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
  const screenWidth = Dimensions.get('window').width; // largura da tela

  const togglePrato = (id) => {
    setSelecionado(selecionado === id ? null : id);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Escolha um prato:</Text>
      <View style={styles.lista}>
        {pratos.map((prato) => (
          <TouchableOpacity
            key={prato.id}
            style={styles.card}
            onPress={() => togglePrato(prato.id)}
            activeOpacity={0.9}
          >
            <Image
              source={{ uri: prato.imagem }}
              style={[styles.imagem, { width: screenWidth - 20, height: 200 }]}
            />
            <Text style={styles.nome}>{prato.nome}</Text>

            {selecionado === prato.id && (
              <View style={styles.detalhes}>
                <Text style={styles.subtitulo}>Ingredientes:</Text>
                {prato.ingredientes.map((item, index) => (
                  <Text key={index} style={styles.textoItem}>• {item}</Text>
                ))}
                <Text style={styles.subtitulo}>Modo de preparo:</Text>
                {prato.instrucoes.map((item, index) => (
                  <Text key={index} style={styles.textoItem}>{index + 1}. {item}</Text>
                ))}
              </View>
              
            )}
       
          </TouchableOpacity>
       
       
       ))}
      </View>

       <TouchableOpacity
                  style={[styles.botaoExtra, styles.botaoComBorda, { backgroundColor: '#888' }]}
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
    backgroundColor: '#000', // fundo preto
    alignItems: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#fff', // título branco
  },
  lista: {
    width: '100%',
  },
  card: {
    width: '100%',
    backgroundColor: '#222',
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 3,
  },
  imagem: {
    height: 200,
    resizeMode: 'cover',
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    padding: 10,
    textAlign: 'center',
    backgroundColor: '#2AAD7F',
    color: '#fff',
  },
  
  detalhes: {
    padding: 10,
    backgroundColor: '#111',
  },
  subtitulo: {
    fontWeight: 'bold',
    marginTop: 5,
    marginBottom: 5,
    color: '#2AAD7F',
  },
  textoItem: {
    fontSize: 14,
    marginBottom: 3,
    color: '#fff',
  },
});
