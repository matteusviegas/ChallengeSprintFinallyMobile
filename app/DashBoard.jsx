import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Lista de pratos (para histórico)
const pratos = [
  { id: 1, nome: 'Bolo de Caneca', imagem: 'https://img.cybercook.com.br/receitas/740/bolo-de-caneca.jpg' },
  { id: 2, nome: 'Omelete Simples', imagem: 'https://www.receiteria.com.br/wp-content/uploads/omelete-simples-00.jpg' },
  { id: 3, nome: 'Tapioca com Queijo', imagem: 'https://guiadacozinha.com.br/wp-content/uploads/2021/12/tapioca-com-queijo.jpg' },
];

export default function DashboardScreen({ navigation }) {
  const [objetivo, setObjetivo] = useState(false);
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [valor, setValor] = useState('');
  const [registros, setRegistros] = useState([]);

  const [openIMC, setOpenIMC] = useState(false);
  const [openCozinha, setOpenCozinha] = useState(false);
  const [openGlicemia, setOpenGlicemia] = useState(false);
  const [openPratos, setOpenPratos] = useState(false);

  const adicionarRegistro = () => {
    if (!data || !hora || !valor) {
      alert('Preencha todos os campos!');
      return;
    }
    const valorNum = parseFloat(valor.replace(',', '.'));
    if (isNaN(valorNum)) {
      alert('Valor inválido!');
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

  const Seção = ({ title, open, setOpen, children }) => (
    <View style={styles.sectionContainer}>
      <TouchableOpacity onPress={() => setOpen(!open)} style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Text style={styles.sectionIcon}>{open ? '-' : '+'}</Text>
      </TouchableOpacity>
      {open && <View style={styles.sectionContent}>{children}</View>}
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Botão Voltar */}
      <TouchableOpacity style={styles.btnVoltar} onPress={() => navigation.goBack()}>
        <Text style={styles.btnVoltarText}>Voltar</Text>
      </TouchableOpacity>

      {/* Seções expansíveis */}
      <Seção title="IMC" open={openIMC} setOpen={setOpenIMC}>
        <View style={styles.card}>
          <Text style={styles.value}>28.9 kg/m²</Text>
          <Text style={styles.desc}>Ideal: 47.4 a 63.7 Kg</Text>
        </View>
      </Seção>

      <Seção title="Relatório Cozinha" open={openCozinha} setOpen={setOpenCozinha}>
        <View style={styles.reportBoxCozinha}>
          <Text style={styles.reportText}>Você ingeriu X calorias hoje. Seu limite é Y.</Text>
        </View>
      </Seção>

      <Seção title="Registro de Glicemia" open={openGlicemia} setOpen={setOpenGlicemia}>
        <View style={styles.form}>
          <Text style={styles.label}>Data:</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#555"
            value={data}
            onChangeText={setData}
          />
          <Text style={styles.label}>Horário:</Text>
          <TextInput
            style={styles.input}
            placeholder="HH:mm"
            placeholderTextColor="#555"
            value={hora}
            onChangeText={setHora}
          />
          <Text style={styles.label}>Valor (mg/dL):</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 118"
            placeholderTextColor="#555"
            value={valor}
            keyboardType="numeric"
            onChangeText={setValor}
          />
          <TouchableOpacity style={styles.btnEnviar} onPress={adicionarRegistro}>
            <Text style={styles.btnEnviarText}>Adicionar Registro</Text>
          </TouchableOpacity>

          {registros.map((item) => (
            <View key={item.id} style={styles.registro}>
              <Text style={styles.registroText}>{item.data} - {item.hora} - {item.valor} mg/dL</Text>
            </View>
          ))}

          <View style={styles.media}>
            <Text style={styles.subtitle}>Média: {media} mg/dL</Text>
          </View>
        </View>
      </Seção>

      <Seção title="Histórico de Pratos" open={openPratos} setOpen={setOpenPratos}>
        {pratos.map((prato) => (
          <View key={prato.id} style={styles.pratoCard}>
            <Image source={{ uri: prato.imagem }} style={styles.pratoImagem} />
            <Text style={styles.pratoNome}>{prato.nome}</Text>
          </View>
        ))}
      </Seção>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#0E1E1C', padding: 15, alignItems: 'center', justifyContent: 'center' },

  // Botão Voltar
  btnVoltar: { backgroundColor: '#2E8B57', padding: 12, borderRadius: 8, marginBottom: 20, width: '50%', alignItems: 'center' },
  btnVoltarText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

  sectionContainer: { width: '90%', marginBottom: 20, borderRadius: 8, overflow: 'hidden', alignItems: 'center' },
  sectionHeader: {
    backgroundColor: '#4CE36C',
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 8,
    width: '100%',
  },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', textAlign: 'center', flex: 1 },
  sectionIcon: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  sectionContent: { padding: 15, backgroundColor: '#1F3A37', borderBottomLeftRadius: 8, borderBottomRightRadius: 8, alignItems: 'center' },

  // IMC
  card: { backgroundColor: '#2C313A', padding: 15, borderRadius: 10, alignItems: 'center', width: '100%' },
  value: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  desc: { color: '#ccc', fontSize: 14, marginTop: 5 },

  // Cozinha
  reportBoxCozinha: { backgroundColor: '#fff', padding: 20, borderRadius: 10, width: '100%' },
  reportText: { color: '#000', fontSize: 16, textAlign: 'center' },

  // Registro Glicemia
  form: { marginTop: 10, width: '100%', alignItems: 'center' },
  label: { color: '#fff', fontWeight: 'bold', marginTop: 10, alignSelf: 'center' },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 6, marginTop: 5, color: '#000', width: '80%' },
  btnEnviar: { backgroundColor: '#4CE36C', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 10, width: '50%' },
  btnEnviarText: { color: '#0B0B0B', fontWeight: 'bold' },
  registro: { padding: 8, borderBottomWidth: 1, borderBottomColor: '#555', width: '100%' },
  registroText: { color: '#fff', textAlign: 'center' },
  media: { backgroundColor: '#4CE36C', padding: 12, borderRadius: 8, marginTop: 10, width: '50%' },
  subtitle: { fontWeight: 'bold', color: '#0B0B0B', textAlign: 'center' },

  // Histórico de pratos
  pratoCard: { marginBottom: 15, borderRadius: 10, overflow: 'hidden', backgroundColor: '#222', width: '100%' },
  pratoImagem: { width: '100%', height: 180, resizeMode: 'cover' },
  pratoNome: { color: '#fff', textAlign: 'center', padding: 10, fontWeight: 'bold', backgroundColor: '#4CE36C' },
});
