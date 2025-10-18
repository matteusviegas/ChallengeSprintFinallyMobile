import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CalculoIMC from './PerguntasIMC';

export default function QuestionarioSimples({ voltarPaginaInicial }) {
  const perguntas = [
    {
      pergunta: 'Qual seu objetivo?',
      opcoes: ['Perder peso', 'Ganhar massa', 'Manter peso', 'Melhorar saúde geral', 'Monitorar minha alimentação'],
    },
    {
      pergunta: 'Possui alguma restrição? Se sim, qual?',
      opcoes: ['Sim', 'Não','Diabetes','Pressão alta','Grávidez','Intolerância à lactose', 'Outro']
    }
  ];

  const [indicePergunta, setIndicePergunta] = useState(0);
  const [respostas, setRespostas] = useState([]);
  const [mostrarIMC, setMostrarIMC] = useState(false);
  const [finalizado, setFinalizado] = useState(false);

  const handleSelecionarOpcao = (opcao) => {
    // salva resposta da pergunta atual
    setRespostas([...respostas, { pergunta: perguntas[indicePergunta].pergunta, resposta: opcao }]);

    // Se for a primeira pergunta, abre a tela de IMC
    if (indicePergunta === 0) {
      setMostrarIMC(true);
    } else {
      // Próxima pergunta
      if (indicePergunta + 1 >= perguntas.length) {
        setFinalizado(true);
      }
      setIndicePergunta(indicePergunta + 1);
    }
  };

  const handleIMCDone = (resultadoIMC) => {
    // adiciona o IMC às respostas
    setRespostas(prev => [
      ...prev,
      { pergunta: 'IMC', resposta: `${resultadoIMC.imc.toFixed(1)} (${resultadoIMC.classificacao})` }
    ]);

    setMostrarIMC(false);

    if (indicePergunta + 1 >= perguntas.length) {
      setFinalizado(true);
    }

    setIndicePergunta(indicePergunta + 1); // volta pro questionário ou finaliza
  };

  if (mostrarIMC) {
    return <CalculoIMC onDone={handleIMCDone} />;
  }

  if (finalizado) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Obrigado por nos ajudar!</Text>
        <Text style={styles.subTitle}>Aqui estão os seus resultados:</Text>
        <ScrollView style={styles.scroll}>
          {respostas.map((r, i) => (
            <View key={i} style={styles.resultBox}>
              <Text style={styles.resultPergunta}>{r.pergunta}</Text>
              <Text style={styles.resultResposta}>{r.resposta}</Text>
            </View>
          ))}
        </ScrollView>
        <TouchableOpacity style={styles.button} onPress={voltarPaginaInicial}>
          <Text style={styles.buttonText}>Voltar para a página inicial</Text>
        </TouchableOpacity>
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
    padding: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
  },
  pergunta: {
    fontSize: 26,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: '600',
    color: '#333',
  },
  card: {
    backgroundColor: '#98E398',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  cardText: {
    fontSize: 18,
    color: '#000',
    fontWeight: '500',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
    color: '#1F3A37',
  },
  subTitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },
  scroll: {
    maxHeight: '60%',
    marginBottom: 20,
  },
  resultBox: {
    backgroundColor: '#2AAD7F',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  resultPergunta: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000ff',
  },
  resultResposta: {
    fontSize: 16,
    color: '#ffffffff',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#2AAD7F',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#000',
    fontSize: 17,
    fontWeight: '600',
  },
});
