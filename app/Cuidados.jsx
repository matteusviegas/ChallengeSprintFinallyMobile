import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';


export default function App() {
  const [notificacao, setNotificacao] = useState(true);
  const [medicamento, setMedicamento] = useState('Insulina');
  const [horarioMedicamento, setHorarioMedicamento] = useState('08:00 AM');
  const [repetirMedicamento, setRepetirMedicamento] = useState('Diário');

  const [hidratacaoHorario, setHidratacaoHorario] = useState('10:00 AM');
  const [hidratacaoQuantidade, setHidratacaoQuantidade] = useState('250ml');

  const [refeicaoHorario, setRefeicaoHorario] = useState('12:30 AM');
  const [refeicaoTipo, setRefeicaoTipo] = useState('Almoço');

  const [suplementoHorario, setSuplementoHorario] = useState('07:30 AM');
  const [suplementoTipo, setSuplementoTipo] = useState('Vitamina C');

  const [alergia, setAlergia] = useState('Camarão');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registro de Glicemia</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>NOTIFICAÇÃO</Text>
        <Switch value={notificacao} onValueChange={setNotificacao} />
      </View>

      <View style={styles.section}>
        <Text>Medicamento:</Text>
        <TextInput style={styles.input} value={medicamento} onChangeText={setMedicamento} />

        <Text>Horário:</Text>
        <TextInput style={styles.input} value={horarioMedicamento} onChangeText={setHorarioMedicamento} />

<Text>Repetir:</Text>
<TextInput
  style={styles.input}
  value={repetirMedicamento}
  onChangeText={setRepetirMedicamento}
  placeholder="Ex: Diário ou Semanal"
/>
       
      </View>

      <View style={styles.section}>
        <Text>Hidratação - Horário:</Text>
        <TextInput style={styles.input} value={hidratacaoHorario} onChangeText={setHidratacaoHorario} />

        <Text>Quantidade:</Text>
        <TextInput style={styles.input} value={hidratacaoQuantidade} onChangeText={setHidratacaoQuantidade} />
      </View>

      <View style={styles.section}>
        <Text>Refeição - Horário:</Text>
        <TextInput style={styles.input} value={refeicaoHorario} onChangeText={setRefeicaoHorario} />

        <Text>Tipo:</Text>
        <TextInput style={styles.input} value={refeicaoTipo} onChangeText={setRefeicaoTipo} />
      </View>

      <View style={styles.section}>
        <Text>Suplemento - Horário:</Text>
        <TextInput style={styles.input} value={suplementoHorario} onChangeText={setSuplementoHorario} />

        <Text>Tipo:</Text>
        <TextInput style={styles.input} value={suplementoTipo} onChangeText={setSuplementoTipo} />
      </View>

      <View style={styles.section}>
        <Text>Possui alergia?</Text>
        <TextInput style={styles.input} value={alergia} onChangeText={setAlergia} />
        <Text style={styles.smallText}>Não se preocupe, iremos restringir o cardápio de acordo com sua alergia</Text>
      </View>

      <Button title="Salvar" onPress={() => alert("Dados salvos (não realmente)")}/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 60,
    backgroundColor: '#e8f5e9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    backgroundColor:'#98E398',  
    color: '#2e7d32',
  },
  section: {
    marginBottom: 20,
    backgroundColor: '#2AAD7F',
    padding: 15,
    borderRadius: 10,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    width:'33%',
    padding: 8,
    marginTop: 5,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  picker: {
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  smallText: {
    fontSize: 12,
    color: '#555',
    marginTop: 5,
  },
});
