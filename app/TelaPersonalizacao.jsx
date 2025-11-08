import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CalculoIMC from './PerguntasIMC';

export default function TelaPersonalizacao() {
  const perguntas = [
    {
      pergunta: 'Qual é o seu objetivo?',
      opcoes: ['Perder peso', 'Ganhar massa', 'Manter peso', 'Melhorar saúde', 'Controlar alimentação'],
    },
    {
      pergunta: 'Você possui alguma restrição alimentar?',
      opcoes: ['Não', 'Diabetes', 'Pressão alta', 'Gravidez', 'Intolerância à lactose', 'Outro'],
    },
    {
      pergunta: 'Com que frequência você pratica atividades físicas e qual o nível de intensidade?',
      opcoes: ['Não pratico', '1-2 vezes por semana, leve', '3-4 vezes por semana, moderado', '5+ vezes por semana, intenso'],
    },
    {
      pergunta: 'Como você descreveria seus hábitos alimentares atualmente?',
      opcoes: [
        'Comer de forma irregular, sem rotina',
        'Tento comer saudável, mas ainda consumo ultraprocessados',
        'Mantenho uma alimentação equilibrada na maior parte do tempo',
        'Seguo uma dieta bem estruturada, contando calorias/macros',
      ],
    },
  ];

  // Estados principais
  const [indicePergunta, setIndicePergunta] = useState(0);
  const [respostas, setRespostas] = useState([]);
  const [mostrarIMC, setMostrarIMC] = useState(false);
  const [finalizado, setFinalizado] = useState(false);

  // Lógica de seleção de opção
  const handleSelecionarOpcao = (opcao) => {
    setRespostas([...respostas, { pergunta: perguntas[indicePergunta].pergunta, resposta: opcao }]);

    if (indicePergunta === 0) {
      setMostrarIMC(true);
    } else {
      if (indicePergunta + 1 >= perguntas.length) setFinalizado(true);
      setIndicePergunta(indicePergunta + 1);
    }
  };

  // Retorno do cálculo do IMC
  const handleIMCDone = (resultadoIMC) => {
    setRespostas((prev) => [
      ...prev,
      { pergunta: 'IMC', resposta: `${resultadoIMC.imc.toFixed(1)} (${resultadoIMC.classificacao})` },
    ]);
    setMostrarIMC(false);
    if (indicePergunta + 1 >= perguntas.length) setFinalizado(true);
    setIndicePergunta(indicePergunta + 1);
  };

  // Mostra tela do IMC
  if (mostrarIMC) return <CalculoIMC onDone={handleIMCDone} />;

  // Tela final de resultados
  if (finalizado) {
    return (
      <View style={styles.container}>
        <Ionicons name="checkmark-circle" size={80} color="#00E676" style={{ marginBottom: 15 }} />
        <Text style={styles.title}>🎉 Questionário finalizado!</Text>
        <Text style={styles.subTitle}>Aqui estão suas respostas:</Text>

        <ScrollView style={styles.scroll}>
          {respostas.map((r, i) => (
            <View key={i} style={styles.resultBox}>
              <Text style={styles.resultPergunta}>{r.pergunta}</Text>
              <Text style={styles.resultResposta}>{r.resposta}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Botão voltar para Home */}
        <TouchableOpacity style={styles.btnVoltarHome} onPress={() => router.push('/Home')}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
          <Text style={styles.btnVoltarTexto}>Voltar para Home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Pergunta atual
  const perguntaAtual = perguntas[indicePergunta];

  return (
    <View style={styles.container}>
      {/* Botão de voltar no topo */}
      <TouchableOpacity style={styles.topVoltar} onPress={() => router.push('/Home')}>
        <Ionicons name="arrow-back" size={22} color="#fff" />
        <Text style={styles.topVoltarTexto}>Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.pergunta}>{perguntaAtual.pergunta}</Text>

      {perguntaAtual.opcoes.map((opcao, index) => (
        <TouchableOpacity
          key={index}
          style={styles.btnOpcao}
          activeOpacity={0.8}
          onPress={() => handleSelecionarOpcao(opcao)}
        >
          <Text style={styles.txtOpcao}>{opcao}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#004D40',
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pergunta: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 30,
    textAlign: 'center',
    lineHeight: 32,
  },
  btnOpcao: {
    backgroundColor: '#00E676',
    paddingVertical: 16,
    borderRadius: 14,
    marginBottom: 15,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 5,
  },
  txtOpcao: {
    fontSize: 18,
    fontWeight: '700',
    color: '#004D40',
    textAlign: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 18,
    color: '#E0F2F1',
    textAlign: 'center',
    marginBottom: 20,
  },
  scroll: {
    width: '100%',
    maxHeight: '50%',
    marginBottom: 25,
  },
  resultBox: {
    backgroundColor: '#E0F2F1',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  resultPergunta: {
    fontSize: 16,
    fontWeight: '800',
    color: '#004D40',
  },
  resultResposta: {
    fontSize: 16,
    color: '#00796B',
    marginTop: 5,
  },
  btnVoltarHome: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00796B',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    elevation: 4,
  },
  btnVoltarTexto: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
  },
  topVoltar: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    backgroundColor: '#00796B',
    padding: 8,
    borderRadius: 10,
    position: 'absolute',
    top: 40,
    left: 20,
  },
  topVoltarTexto: {
    color: '#FFFFFF',
    marginLeft: 6,
    fontWeight: '700',
  },
});
