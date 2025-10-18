import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function CalculoIMC({ onDone }) {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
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

      <TouchableOpacity style={styles.button} onPress={calcular}>
        <Text style={styles.buttonText}>Calcular IMC</Text>
      </TouchableOpacity>

      {resultado && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>IMC: {resultado.imc.toFixed(1)}</Text>
          <Text style={styles.resultSub}>{resultado.classificacao}</Text>
          <Text style={styles.resultSub}>Peso: {resultado.peso} kg • Altura: {resultado.altura} m</Text>
        </View>
      )}

      <TouchableOpacity style={[styles.button, { marginTop: 12 }]} onPress={confirmarEVoltar}>
        <Text style={styles.buttonText}>OK — Continuar</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0E1E1C',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 14,
  },
  label: {
    color: '#9FE870',
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#98E398',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 6,
  },
  buttonText: {
    color: '#000',
    fontWeight: '600',
  },
  resultBox: {
    backgroundColor: '#1F3A37',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },
  resultText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  resultSub: {
    color: '#fff',
    fontSize: 16,
    marginTop: 4,
  },
});
