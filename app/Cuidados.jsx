import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

export default function App() {
  const [notificacao, setNotificacao] = useState(true);
  const [medicamento, setMedicamento] = useState('Insulina');
  const [horarioMedicamento, setHorarioMedicamento] = useState('08:00 AM');
  const [repetirMedicamento, setRepetirMedicamento] = useState('Diário');

  const [hidratacaoHorario, setHidratacaoHorario] = useState('10:00 AM');
  const [hidratacaoQuantidade, setHidratacaoQuantidade] = useState('250ml');

  const [refeicaoHorario, setRefeicaoHorario] = useState('12:30 PM');
  const [refeicaoTipo, setRefeicaoTipo] = useState('Almoço');

  const [suplementoHorario, setSuplementoHorario] = useState('07:30 AM');
  const [suplementoTipo, setSuplementoTipo] = useState('Vitamina C');

  const [alergia, setAlergia] = useState('Camarão');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registro de Glicemia</Text>

      {/* Seção Notificação */}
      <View style={styles.sectionNotificacao}>
        <Text style={styles.sectionTitle}>NOTIFICAÇÃO</Text>
        <Switch value={notificacao} onValueChange={setNotificacao} />
      </View>

      {/* Seções com fundo verde */}
      <View style={styles.greenSection}>
        {/* Seção Medicamento */}
        <View style={styles.section}>
          <Text style={styles.label}>Medicamento:</Text>
          <TextInput style={[styles.input, { width: '100%' }]} value={medicamento} onChangeText={setMedicamento} />

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 5 }}>
              <Text style={styles.label}>Horário:</Text>
              <TextInput style={styles.input} value={horarioMedicamento} onChangeText={setHorarioMedicamento} />
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Text style={styles.label}>Repetir:</Text>
              <TextInput
                style={styles.input}
                value={repetirMedicamento}
                onChangeText={setRepetirMedicamento}
                placeholder="Ex: Diário ou Semanal"
              />
            </View>
          </View>
        </View>

        {/* Seção Hidratação */}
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

        {/* Seção Refeição */}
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

        {/* Seção Suplemento */}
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

        {/* Seção Alergia */}
        <View style={styles.section}>
          <Text style={styles.label}>Possui alergia?</Text>
          <TextInput style={[styles.input, { width: '100%' }]} value={alergia} onChangeText={setAlergia} />
          <Text style={styles.smallText}>Não se preocupe, iremos restringir o cardápio de acordo com sua alergia</Text>
        </View>
      </View>

      {/* Botão salvar */}
      <Button title="Salvar" onPress={() => alert("Dados salvos (não realmente)")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 60,
    backgroundColor: '#000', // fundo preto da página
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#fff', // título branco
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
    color: '#fff', // texto branco
  },
  greenSection: {
    backgroundColor: '#2AAD7F', // fundo verde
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
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    padding: 8,
    backgroundColor: '#fff',
    color: '#000',
  },
  smallText: {
    fontSize: 12,
    color: '#555',
    marginTop: 5,
  },
});
