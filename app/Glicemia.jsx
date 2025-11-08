import { router } from 'expo-router';
import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function IMCGlicemiaScreen() {
  // --- Estado IMC ---
  const [objetivo, setObjetivo] = useState(false);
  const [altura, setAltura] = useState('1.70'); // metros
  const [peso, setPeso] = useState('70'); // kg
  const [idade, setIdade] = useState('25'); // anos
  const [imc, setIMC] = useState(null);

  // --- Estado Registro de Glicemia ---
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [valor, setValor] = useState('');
  const [registros, setRegistros] = useState([]);

  // --- Cálculo IMC ---
  const calcularIMC = () => {
    const alturaNum = parseFloat(altura.replace(',', '.'));
    const pesoNum = parseFloat(peso.replace(',', '.'));
    if (isNaN(alturaNum) || isNaN(pesoNum) || alturaNum <= 0 || pesoNum <= 0) {
      alert('Informe peso e altura válidos!');
      return;
    }
    const resultado = pesoNum / (alturaNum * alturaNum);
    setIMC(resultado.toFixed(1));
  };

  // --- Adicionar registro de glicemia ---
  const adicionarRegistro = () => {
    if (!data || !hora || !valor) {
      alert('Preencha todos os campos!');
      return;
    }
    const valorNum = parseFloat(valor.replace(',', '.'));
    if (isNaN(valorNum)) {
      alert('Valor da glicemia inválido!');
      return;
    }
    const novoRegistro = { id: Date.now().toString(), data, hora, valor: valorNum };
    setRegistros([novoRegistro, ...registros]);
    setData('');
    setHora('');
    setValor('');
  };

  // --- Média glicemia ---
  const mediaGlicemia = registros.length
    ? (registros.reduce((acc, cur) => acc + cur.valor, 0) / registros.length).toFixed(2)
    : 0;

  return (
    <ScrollView style={styles.container}>
      {/* ------------------ BOTÃO VOLTAR HOME ------------------ */}
      <TouchableOpacity style={styles.btnVoltar} onPress={() => router.push('/Home')}>
        <Text style={styles.btnVoltarText}>← Voltar para Home</Text>
      </TouchableOpacity>

      {/* ------------------ DASHBOARD IMC ------------------ */}
      <Text style={styles.title}>IMC</Text>

      <View style={styles.infoRow}>
        <TextInput
          style={styles.infoBox}
          value={idade}
          onChangeText={setIdade}
          placeholder="Idade"
          keyboardType="numeric"
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.infoBox}
          value={peso}
          onChangeText={setPeso}
          placeholder="Peso (kg)"
          keyboardType="numeric"
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.infoBox}
          value={altura}
          onChangeText={setAltura}
          placeholder="Altura (m)"
          keyboardType="numeric"
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.subTitle}>
          {imc
            ? imc < 18.5
              ? 'Magreza'
              : imc < 25
              ? 'Normal'
              : imc < 30
              ? 'Sobrepeso'
              : 'Obesidade'
            : 'Aguardando cálculo'}
        </Text>
        <Text style={styles.value}>{imc ?? '--'} kg/m²</Text>
        <Text style={styles.desc}>
          {imc
            ? `Peso ideal: ${(altura * altura * 18.5).toFixed(1)} a ${(altura * altura * 24.9).toFixed(1)} kg`
            : 'Preencha peso e altura e calcule!'}
        </Text>
        <Button title="Calcular IMC" color="#9FE870" onPress={calcularIMC} />
      </View>

      {/* ------------------ RELATÓRIO COZINHA ------------------ */}
      <Text style={styles.section}>RELATÓRIO - COZINHA</Text>
      <View style={styles.reportBox}>
        <Text style={styles.text}>
          Você ingeriu 1200 calorias hoje. Seu limite recomendado é 2000 calorias.
        </Text>
      </View>

      {/* ------------------ REGISTRO DE GLICEMIA ------------------ */}
      <Text style={styles.section}>Registro de Glicemia</Text>
      <View style={styles.form}>
        <Text>Data (ex: 2023-10-15):</Text>
        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#555"
          value={data}
          onChangeText={setData}
        />

        <Text>Horário (ex: 08:30):</Text>
        <TextInput
          style={styles.input}
          placeholder="HH:mm"
          placeholderTextColor="#555"
          value={hora}
          onChangeText={setHora}
        />

        <Text>Valor da Glicemia (mg/dL):</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 118"
          placeholderTextColor="#555"
          value={valor}
          keyboardType="numeric"
          onChangeText={setValor}
        />

        <Button title="Adicionar Registro" onPress={adicionarRegistro} color="#9FE870" />
      </View>

      {/* Lista de registros */}
      <View style={styles.lista}>
        <Text style={styles.subtitle}>Registros</Text>
        {registros.length === 0 && <Text style={{ color: '#fff' }}>Nenhum registro ainda.</Text>}

        {registros.map((item) => (
          <View key={item.id} style={styles.registro}>
            <Text style={{ color: '#fff' }}>
              {item.data} - {item.hora} - {item.valor} mg/dL
            </Text>
          </View>
        ))}
      </View>

      {/* Média glicemia */}
      <View style={styles.media}>
        <Text style={styles.subtitle}>Média da glicemia: {mediaGlicemia} mg/dL</Text>
        <Text style={styles.subtitle}>Último IMC: {imc ?? '--'} kg/m²</Text>
      </View>

      {/* Alterar objetivo */}
      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Alterar Objetivo?</Text>
        <Switch value={objetivo} onValueChange={setObjetivo} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E1E1C',
    padding: 20,
  },
  btnVoltar: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#1F3A37',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  btnVoltarText: { color: '#fff', fontWeight: 'bold' },
  title: { color: 'white', fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  section: { color: '#9FE870', fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  card: { backgroundColor: '#1F3A37', padding: 15, borderRadius: 10, alignItems: 'center', marginVertical: 10 },
  subTitle: { color: '#9FE870', fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  value: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  desc: { color: '#ccc', fontSize: 12, marginBottom: 6 },
  reportBox: { backgroundColor: '#1F3A37', padding: 10, borderRadius: 8, marginTop: 4 },
  text: { color: 'white' },
  form: { backgroundColor: '#1F3A37', padding: 15, borderRadius: 10, marginTop: 10, marginBottom: 20 },
  input: { backgroundColor: '#fff', color: '#000', borderRadius: 5, padding: 10, marginBottom: 10 },
  lista: { backgroundColor: '#1F3A37', padding: 15, borderRadius: 8, marginBottom: 20 },
  registro: { paddingVertical: 5, borderBottomColor: '#555', borderBottomWidth: 0.5 },
  media: { padding: 15, backgroundColor: '#1F3A37', borderRadius: 8, marginBottom: 30 },
  subtitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 6, color: '#9FE870' },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 },
  switchText: { color: 'white', fontWeight: 'bold' },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 },
  infoBox: { backgroundColor: '#1F3A37', color: 'white', padding: 10, borderRadius: 8, flex: 1, textAlign: 'center', marginHorizontal: 4 },
});
