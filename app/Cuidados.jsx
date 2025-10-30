import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [notificacao, setNotificacao] = useState(true);
  const [medicamento, setMedicamento] = useState('');
  const [horarioMedicamento, setHorarioMedicamento] = useState('');
  const [repetirMedicamento, setRepetirMedicamento] = useState('');

  const [hidratacaoHorario, setHidratacaoHorario] = useState('');
  const [hidratacaoQuantidade, setHidratacaoQuantidade] = useState('');

  const [refeicaoHorario, setRefeicaoHorario] = useState('');
  const [refeicaoTipo, setRefeicaoTipo] = useState('');

  const [suplementoHorario, setSuplementoHorario] = useState('');
  const [suplementoTipo, setSuplementoTipo] = useState('');

  const [alergia, setAlergia] = useState('');

  // Carregar dados salvos
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await AsyncStorage.getItem('registro');
        if (data) {
          const json = JSON.parse(data);
          setNotificacao(json.notificacao ?? true);
          setMedicamento(json.medicamento ?? '');
          setHorarioMedicamento(json.horarioMedicamento ?? '');
          setRepetirMedicamento(json.repetirMedicamento ?? '');
          setHidratacaoHorario(json.hidratacaoHorario ?? '');
          setHidratacaoQuantidade(json.hidratacaoQuantidade ?? '');
          setRefeicaoHorario(json.refeicaoHorario ?? '');
          setRefeicaoTipo(json.refeicaoTipo ?? '');
          setSuplementoHorario(json.suplementoHorario ?? '');
          setSuplementoTipo(json.suplementoTipo ?? '');
          setAlergia(json.alergia ?? '');
        }
      } catch (e) {
        console.log('Erro ao carregar dados', e);
      }
    };
    loadData();
  }, []);

  // Salvar dados
  const salvarDados = async () => {
    try {
      const json = {
        notificacao,
        medicamento,
        horarioMedicamento,
        repetirMedicamento,
        hidratacaoHorario,
        hidratacaoQuantidade,
        refeicaoHorario,
        refeicaoTipo,
        suplementoHorario,
        suplementoTipo,
        alergia,
      };
      await AsyncStorage.setItem('registro', JSON.stringify(json));
      Alert.alert('Sucesso', 'Dados salvos!');
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível salvar os dados.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registro de Glicemia</Text>

      <View style={styles.sectionNotificacao}>
        <Text style={styles.sectionTitle}>NOTIFICAÇÃO</Text>
        <Switch value={notificacao} onValueChange={setNotificacao} />
      </View>

      <View style={styles.greenSection}>
        <View style={styles.section}>
          <Text style={styles.label}>Medicamento:</Text>
          <TextInput style={[styles.input]} value={medicamento} onChangeText={setMedicamento} />

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 5 }}>
              <Text style={styles.label}>Horário:</Text>
              <TextInput style={styles.input} value={horarioMedicamento} onChangeText={setHorarioMedicamento} />
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Text style={styles.label}>Repetir:</Text>
              <TextInput style={styles.input} value={repetirMedicamento} onChangeText={setRepetirMedicamento} placeholder="Diário ou Semanal" />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 5 }}>
              <Text style={styles.label}>Hidratação - Horário:</Text>
              <TextInput style={styles.input} value={hidratacaoHorario} onChangeText={setHidratacaoHorario} />
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Text style={styles.label}>Quantidade:</Text>
              <TextInput style={styles.input} value={hidratacaoQuantidade} onChangeText={setHidratacaoQuantidade} />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 5 }}>
              <Text style={styles.label}>Refeição - Horário:</Text>
              <TextInput style={styles.input} value={refeicaoHorario} onChangeText={setRefeicaoHorario} />
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Text style={styles.label}>Tipo:</Text>
              <TextInput style={styles.input} value={refeicaoTipo} onChangeText={setRefeicaoTipo} />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 5 }}>
              <Text style={styles.label}>Suplemento - Horário:</Text>
              <TextInput style={styles.input} value={suplementoHorario} onChangeText={setSuplementoHorario} />
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Text style={styles.label}>Tipo:</Text>
              <TextInput style={styles.input} value={suplementoTipo} onChangeText={setSuplementoTipo} />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Possui alergia?</Text>
          <TextInput style={[styles.input]} value={alergia} onChangeText={setAlergia} />
          <Text style={styles.smallText}>Não se preocupe, iremos restringir o cardápio de acordo com sua alergia</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.botaoSalvar} onPress={salvarDados}>
        <Text style={styles.botaoText}>Salvar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 60,
    backgroundColor: '#000',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#fff',
  },
  sectionNotificacao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#fff',
  },
  greenSection: {
    backgroundColor: '#2AAD7F',
    padding: 15,
    borderRadius: 10,
  },
  section: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: '#fff',
    marginTop: 5,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 5,
    padding: 8,
    backgroundColor: '#fff',
    color: '#000',
  },
  smallText: {
    fontSize: 12,
    color: '#111',
    marginTop: 5,
  },
  botaoSalvar: {
    backgroundColor: '#FF5733',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  botaoText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
