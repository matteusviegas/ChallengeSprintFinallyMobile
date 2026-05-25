import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import PerguntasIMC from '@/components/PerguntasIMC';
import { styles } from '@/styles/questionarioSaude';
import { Resposta, ResultadoIMC } from '@/type';
import { perguntas } from '@/constants';

export default function MeuPerfil() {
  const [indicePergunta, setIndicePergunta] = useState(0);
  const [respostas, setRespostas] = useState<Resposta[]>([]);
  const [mostrarIMC, setMostrarIMC] = useState(false);
  const [finalizado, setFinalizado] = useState(false);

  const handleSelecionarOpcao = (opcao: string) => {
    setRespostas([...respostas, { pergunta: perguntas[indicePergunta].pergunta, resposta: opcao }]);

    if (indicePergunta === 0) {
      setMostrarIMC(true);
    } else {
      if (indicePergunta + 1 >= perguntas.length) setFinalizado(true);
      setIndicePergunta(indicePergunta + 1);
    }
  };

  const handleIMCDone = (resultadoIMC: ResultadoIMC) => {
    setRespostas((prev) => [
      ...prev,
      { pergunta: 'IMC', resposta: `${resultadoIMC.imc.toFixed(1)} (${resultadoIMC.classificacao})` },
    ]);
    setMostrarIMC(false);
    if (indicePergunta + 1 >= perguntas.length) setFinalizado(true);
    setIndicePergunta(indicePergunta + 1);
  };

  if (mostrarIMC) return <PerguntasIMC onDone={handleIMCDone} />;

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

        <TouchableOpacity style={styles.btnVoltarHome} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
          <Text style={styles.btnVoltarTexto}>Voltar para Home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.topVoltar} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color="#fff" />
        <Text style={styles.topVoltarTexto}>Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.pergunta}>{perguntas[indicePergunta].pergunta}</Text>

      {perguntas[indicePergunta].opcoes.map((opcao, index) => (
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
