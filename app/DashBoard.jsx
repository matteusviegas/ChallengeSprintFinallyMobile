import { useState } from 'react';
import { Button, Image, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

// Lista de pratos (para histórico)
const pratos = [
  { id: 1, nome: 'Bolo de Caneca', imagem: 'https://img.cybercook.com.br/receitas/740/bolo-de-caneca.jpg' },
  { id: 2, nome: 'Omelete Simples', imagem: 'https://www.receiteria.com.br/wp-content/uploads/omelete-simples-00.jpg' },
  { id: 3, nome: 'Tapioca com Queijo', imagem: 'https://guiadacozinha.com.br/wp-content/uploads/2021/12/tapioca-com-queijo.jpg' },
  { id: 4, nome: 'Macarrão de Panela', imagem: 'https://www.receiteria.com.br/wp-content/uploads/macarrao-de-panela-de-panela-de-pressao-00.jpg' },
  { id: 5, nome: 'Pão com Ovo', imagem: 'https://static.itdg.com.br/images/auto-auto/32ccf77b770875da2b10f66496b894d7/pao-com-ovo.jpg' },
];

// Registros fictícios iniciais
const registrosIniciais = [
  { id: '1', data: '2025-10-01', hora: '08:00', valor: 110 },
  { id: '2', data: '2025-10-02', hora: '08:30', valor: 120 },
  { id: '3', data: '2025-10-03', hora: '09:00', valor: 115 },
  { id: '4', data: '2025-10-04', hora: '08:15', valor: 130 },
  { id: '5', data: '2025-10-05', hora: '08:45', valor: 125 },
  { id: '6', data: '2025-10-06', hora: '08:20', valor: 118 },
  { id: '7', data: '2025-10-07', hora: '08:10', valor: 122 },
  { id: '8', data: '2025-10-08', hora: '09:05', valor: 119 },
  { id: '9', data: '2025-10-09', hora: '08:50', valor: 121 },
];

export default function DashboardScreen() {
  const [objetivo, setObjetivo] = useState(false);
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [valor, setValor] = useState('');
  const [registros, setRegistros] = useState(registrosIniciais);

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
      <View style={styles.imcRow}>
        <Text style={styles.title}>IMC</Text>
        <Text style={styles.tag}>Mulher</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.sobrepesoBox}>
          <Text style={styles.sobrepesoText}>Sobrepeso</Text>
        </View>
        <Text style={styles.value}>28.9 kg/m²</Text>
        <Text style={styles.desc}>Ideal: 47.4 a 63.7 Kg</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoBox}>IDADE: XXXXX</Text>
        <Text style={styles.infoBox}>PESO: XXXXX</Text>
        <Text style={styles.infoBox}>ALTURA: XXXXX</Text>
      </View>

      {/* RELATÓRIO COZINHA */}
      <Text style={[styles.section, styles.sectionCozinha]}>RELATÓRIO - COZINHA</Text>
      <View style={styles.reportBoxCozinha}>
        <Text style={styles.reportText}>Você ingeriu X calorias hoje. Seu limite é Y.</Text>
      </View>

      <Text style={styles.section}>RELATÓRIO - IMC</Text>
      <View style={styles.graph}>
        <Text style={{ color: '#999' }}>[ Gráfico ]</Text>
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>ALTERAR OBJETIVO?</Text>
        <Switch value={objetivo} onValueChange={setObjetivo} />
      </View>

      {/* ------------------ REGISTRO DE GLICEMIA EM COLUNAS ------------------ */}
      <Text style={[styles.section, { marginTop: 30 }]}>Registro de Glicemia</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Data (YYYY-MM-DD):</Text>
        <TextInput style={styles.input} placeholder="YYYY-MM-DD" placeholderTextColor="#555" value={data} onChangeText={setData} />
        <Text style={styles.label}>Horário (HH:mm):</Text>
        <TextInput style={styles.input} placeholder="HH:mm" placeholderTextColor="#555" value={hora} onChangeText={setHora} />
        <Text style={styles.label}>Valor (mg/dL):</Text>
        <TextInput style={styles.input} placeholder="Ex: 118" placeholderTextColor="#555" value={valor} keyboardType="numeric" onChangeText={setValor} />
        <Button title="Adicionar Registro" onPress={adicionarRegistro} color="#9FE870" />
      </View>

      {/* Tabela de registros estilo Excel */}
      <View style={styles.tabela}>
        <View style={[styles.tabelaLinha, styles.tabelaHeader]}>
          <Text style={[styles.celula, styles.cabecalho, { flex: 2 }]}>Data</Text>
          <Text style={[styles.celula, styles.cabecalho, { flex: 1 }]}>Horário</Text>
          <Text style={[styles.celula, styles.cabecalho, { flex: 2 }]}>Valor</Text>
        </View>

        {registros.map((item) => (
          <View key={item.id} style={styles.tabelaLinha}>
            <Text style={[styles.celula, { flex: 2 }]}>{item.data}</Text>
            <Text style={[styles.celula, { flex: 1 }]}>{item.hora}</Text>
            <Text style={[styles.celula, { flex: 2 }]}>{item.valor} mg/dL</Text>
          </View>
        ))}
      </View>

      {/* Média */}
      <View style={styles.media}>
        <Text style={styles.subtitle}>Média de Glicemia: {media} mg/dL</Text>
      </View>

      {/* ------------------ HISTÓRICO DE PRATOS ------------------ */}
      <Text style={[styles.section, { marginTop: 30 }]}>Histórico de Pratos</Text>
      <View style={styles.pratosContainer}>
        {pratos.map((prato) => (
          <View key={prato.id} style={styles.pratoCard}>
            <Image source={{ uri: prato.imagem }} style={styles.pratoImagem} />
            <Text style={styles.pratoNome}>{prato.nome}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E1E1C', padding: 20 },

  // --- DASHBOARD IMC ---
  imcRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  title: { color: 'white', fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  tag: { backgroundColor: '#E95F8A', marginLeft: 10, color: 'white', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10, fontWeight: 'bold' },
  card: { backgroundColor: '#1F3A37', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 15 },
  sobrepesoBox: { position: 'absolute', top: 10, left: 10, backgroundColor: '#fff', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5 },
  sobrepesoText: { color: '#000', fontWeight: 'bold' },
  value: { color: 'white', fontSize: 28, fontWeight: 'bold', marginTop: 20 },
  desc: { color: '#ccc', fontSize: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 },
  infoBox: { color: 'white', backgroundColor: '#1F3A37', padding: 10, borderRadius: 8, flex: 1, textAlign: 'center', marginHorizontal: 4 },

  // RELATÓRIO COZINHA
  section: { color: '#9FE870', fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  sectionCozinha: { textAlign: 'center', backgroundColor: '#2AAD7F', color: '#fff', paddingVertical: 18, borderRadius: 8, fontSize: 20 },
  reportBoxCozinha: { backgroundColor: '#fff', padding: 25, borderRadius: 8, marginTop: 8 },
  reportText: { color: '#000', textAlign: 'center', fontSize: 16 },

  graph: { backgroundColor: '#1F3A37', height: 120, borderRadius: 8, marginTop: 8, alignItems: 'center', justifyContent: 'center' },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 },
  switchText: { color: 'white', fontWeight: 'bold' },

  // --- Registro de Glicemia ---
  form: { backgroundColor: '#1F3A37', padding: 15, borderRadius: 8, marginBottom: 20 },
  label: { color: '#fff', marginTop: 8 },
  input: { backgroundColor: '#fff', marginVertical: 8, padding: 10, borderRadius: 5, borderWidth: 1, borderColor: '#999', color: '#000' },

  tabela: { borderWidth: 1, borderColor: '#9FE870', borderRadius: 8, overflow: 'hidden', marginBottom: 20 },
  tabelaLinha: { flexDirection: 'row' },
  tabelaHeader: { backgroundColor: '#2AAD7F' },
  celula: { padding: 8, textAlign: 'center', color: '#fff', borderRightWidth: 1, borderRightColor: '#9FE870' },
  cabecalho: { fontWeight: 'bold', color: '#fff' },

  media: { padding: 15, backgroundColor: '#9FE870', borderRadius: 8 },
  subtitle: { fontWeight: 'bold', fontSize: 18, color: '#000' },

  // --- Histórico de pratos ---
  pratosContainer: { marginTop: 10 },
  pratoCard: { backgroundColor: '#222', borderRadius: 10, marginBottom: 20, overflow: 'hidden' },
  pratoImagem: { width: '100%', height: 200, resizeMode: 'cover' },
  pratoNome: { color: '#fff', fontSize: 16, fontWeight: 'bold', padding: 10, textAlign: 'center', backgroundColor: '#2AAD7F' },
});
