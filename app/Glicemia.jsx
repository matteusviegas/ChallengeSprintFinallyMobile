import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

export default function IMCGlicemiaScreen() {
  // --- Estado IMC ---
  const [objetivo, setObjetivo] = useState(false);

  // --- Estado Registro de Glicemia ---
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [valor, setValor] = useState('');
  const [registros, setRegistros] = useState([]);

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

  const media = registros.length
    ? (registros.reduce((acc, cur) => acc + cur.valor, 0) / registros.length).toFixed(2)
    : 0;

  return (
    <ScrollView style={styles.container}>
      {/* ------------------ DASHBOARD IMC ------------------ */}
      <Text style={styles.title}>IMC</Text>
      <Text style={styles.tag}>Mulher</Text>

      <View style={styles.card}>
        <Text style={styles.subTitle}>Sobrepeso</Text>
        <Text style={styles.value}>28.9 kg/m²</Text>
        <Text style={styles.desc}>Ideal: 47.4 a 63.7 Kg</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoBox}>IDADE: XXXXX</Text>
        <Text style={styles.infoBox}>PESO: XXXXX</Text>
        <Text style={styles.infoBox}>ALTURA: XXXXX</Text>
      </View>

      <Text style={styles.section}>RELATÓRIO - COZINHA</Text>
      <View style={styles.reportBox}>
        <Text style={styles.text}>Você ingeriu X calorias hoje. Seu limite é Y.</Text>
      </View>

      <Text style={styles.section}>RELATÓRIO - IMC</Text>
      <View style={styles.graph}>
        <Text style={{ color: '#999' }}>[ Gráfico ]</Text>
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>ALTERAR OBJETIVO?</Text>
        <Switch value={objetivo} onValueChange={setObjetivo} />
      </View>

      {/* ------------------ REGISTRO DE GLICEMIA ------------------ */}
      <Text style={[styles.section, { marginTop: 30 }]}>Registro de Glicemia</Text>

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

      <View style={styles.media}>
        <Text style={styles.subtitle}>Média: {media} mg/dL</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E1E1C', // fundo preto
    padding: 20,
  },
  title: { color: 'white', fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  tag: {
    backgroundColor: '#E95F8A',
    alignSelf: 'center',
    color: 'white',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
    marginVertical: 8,
  },
  card: { backgroundColor: '#1F3A37', padding: 15, borderRadius: 10, alignItems: 'center' },
  subTitle: { color: '#9FE870' },
  value: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  desc: { color: '#ccc', fontSize: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 },
  infoBox: {
    color: 'white',
    backgroundColor: '#1F3A37',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 4,
  },
  section: { color: '#9FE870', fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  reportBox: { backgroundColor: '#1F3A37', padding: 10, borderRadius: 8, marginTop: 4 },
  text: { color: 'white' },
  graph: {
    backgroundColor: '#1F3A37',
    height: 120,
    borderRadius: 8,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 },
  switchText: { color: 'white', fontWeight: 'bold' },

  // --- Registro de Glicemia ---
  form: {
    backgroundColor: '#1F3A37',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    color: '#000',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  lista: {
    backgroundColor: '#1F3A37',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  registro: { paddingVertical: 5, borderBottomColor: '#555', borderBottomWidth: 0.5 },
  media: { padding: 15, backgroundColor: '#1F3A37', borderRadius: 8, marginBottom: 30 },
  subtitle: { fontWeight: 'bold', fontSize: 18, marginBottom: 10, color: '#9FE870' },
});
