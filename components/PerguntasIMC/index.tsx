import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { CalculoIMCProps, ResultadoIMC } from '@/type';

export default function PerguntasIMC({ onDone }: CalculoIMCProps) {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState<ResultadoIMC | null>(null);

  const calcularIMC = () => {
    const p = parseFloat(peso.toString().replace(',', '.'));
    const a = parseFloat(altura.toString().replace(',', '.'));

    if (!p || !a) {
      Alert.alert('Erro', 'Informe peso e altura válidos (ex: 70 e 1.75).');
      return;
    }

    const imc = p / (a * a);
    let classificacao = '';

    if (imc < 18.5) classificacao = 'Abaixo do peso';
    else if (imc < 25) classificacao = 'Peso normal';
    else if (imc < 30) classificacao = 'Sobrepeso';
    else classificacao = 'Obesidade';

    setResultado({ imc, classificacao, peso: p, altura: a });
  };

  const confirmarEVoltar = () => {
    if (!resultado) {
      Alert.alert('Aviso', 'Calcule o IMC antes de continuar.');
      return;
    }
    if (typeof onDone === 'function') {
      onDone(resultado);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Text style={styles.title}>Calcular IMC</Text>

      <Text style={styles.label}>Peso (kg)</Text>
      <TextInput
        value={peso}
        onChangeText={setPeso}
        placeholder="Ex: 70"
        keyboardType="numeric"
        style={styles.input}
      />

      <Text style={styles.label}>Altura (m)</Text>
      <TextInput
        value={altura}
        onChangeText={setAltura}
        placeholder="Ex: 1.75"
        keyboardType="numeric"
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={calcularIMC}>
        <Text style={styles.buttonText}>Calcular IMC</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { marginTop: 12 }]} onPress={confirmarEVoltar}>
        <Text style={styles.buttonText}>OK — Continuar</Text>
      </TouchableOpacity>

      {resultado && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>IMC: {resultado.imc.toFixed(1)}</Text>
          <Text style={styles.resultSub}>{resultado.classificacao}</Text>
          <Text style={styles.resultSub}>Peso: {resultado.peso} kg • Altura: {resultado.altura} m</Text>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}
