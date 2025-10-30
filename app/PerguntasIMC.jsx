import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function CalculoIMC({ onDone }) {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState(null);

  // Função simples para calcular IMC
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

      {/* Botões principais */}
      <TouchableOpacity style={styles.button} onPress={calcularIMC}>
        <Text style={styles.buttonText}>Calcular IMC</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { marginTop: 12 }]} onPress={confirmarEVoltar}>
        <Text style={styles.buttonText}>OK — Continuar</Text>
      </TouchableOpacity>

      {/* Resultado abaixo dos botões */}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#004D40', // mesma cor da tela de personalização
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    color: '#00E676',
    marginBottom: 6,
    marginTop: 10,
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#E0F2F1',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    color: '#004D40',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#00E676', // mesma cor verde vibrante
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#004D40',
    fontSize: 18,
    fontWeight: '700',
  },
  resultBox: {
    marginTop: 20,
    backgroundColor: '#1F3A37',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  resultText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  resultSub: {
    color: '#E0F2F1',
    fontSize: 16,
    marginTop: 5,
  },
});
