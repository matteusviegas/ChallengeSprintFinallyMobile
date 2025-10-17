import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function QuestionarioSimples() {
  const perguntas = [
    {
      pergunta: 'Qual seu objetivo?',
      opcoes: ['Perder peso', 'Ganhar massa', 'Manter peso', 'Melhorar saúde geral', ' Monitorar minha alimentação'],
    },
    {
      pergunta: 'Possui alguma restrição?Se sim, qual?',
      opcoes: ['Sim', 'Não','Diabetes','Pressão alta','Grávidez','Intolerância à lactose','Doença celíaca', 'Vegetariano', 'Vegano', 'Outro'],
    }
  ];

  const [indicePergunta, setIndicePergunta] = useState(0);
  const [respostas, setRespostas] = useState([]);

  const handleSelecionarOpcao = (opcao) => {
    setRespostas([...respostas, opcao]);
    setIndicePergunta(indicePergunta + 1);
  };

  if (indicePergunta >= perguntas.length) {
    return (
      <View style={styles.container}>
        <Text style={styles.pergunta}>Resultado final:</Text>
        {respostas.map((r, i) => (
          <Text key={i} style={styles.resposta}>
            {perguntas[i].pergunta}: {r}
          </Text>
        ))}
      </View>
    );
  }

  const perguntaAtual = perguntas[indicePergunta];

  return (
    <View style={styles.container}>
      <Text style={styles.pergunta}>{perguntaAtual.pergunta}</Text>
      {perguntaAtual.opcoes.map((opcao, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => handleSelecionarOpcao(opcao)}
        >
          <Text style={styles.cardText}>{opcao}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  pergunta: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#98E398',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  cardText: {
    fontSize: 16,
    color: 'black',
  },
  resposta: {
    fontSize: 18,
    marginBottom: 10,
  },
});
