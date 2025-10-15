import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [valor, setValor] = useState('');

  const [registros, setRegistros] = useState([]);

  // Função pra adicionar registro novo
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

    const novoRegistro = {
      id: Date.now().toString(),
      data,
      hora,
      valor: valorNum,
    };

    setRegistros([novoRegistro, ...registros]);
    setData('');
    setHora('');
    setValor('');
  };

  // Calcula médi
  const media = registros.length
    ? (registros.reduce((acc, cur) => acc + cur.valor, 0) / registros.length).toFixed(2)
    : 0;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registro de Glicemia</Text>

      {/* Formulário  */}
      <View style={styles.form}>
        <Text>Data (ex: 2023-10-15):</Text>
        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD"
          value={data}
          onChangeText={setData}
        />

        <Text>Horário (ex: 08:30):</Text>
        <TextInput
          style={styles.input}
          placeholder="HH:mm"
          value={hora}
          onChangeText={setHora}
        />

        <Text>Valor da Glicemia (mg/dL):</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 118"
          value={valor}
          keyboardType="numeric"
          onChangeText={setValor}
        />

        <Button title="Adicionar Registro" onPress={adicionarRegistro} />
      </View>

      <View style={styles.lista}>
        <Text style={styles.subtitle}>Registros</Text>
        {registros.length === 0 && <Text>Nenhum registro ainda.</Text>}

        {registros.map((item) => (
          <View key={item.id} style={styles.registro}>
            <Text>{item.data} - {item.hora} - {item.valor} mg/dL</Text>
          </View>
        ))}
      </View>

      {/* Média */}
      <View style={styles.media}>
        <Text style={styles.subtitle}>Média: {media} mg/dL</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#e8f5e9',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2e7d32',
    textAlign: 'center',
  },
  form: {
    backgroundColor: '#c8e6c9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    marginVertical: 8,
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#999',
  },
  lista: {
    backgroundColor: '#c8e6c9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  registro: {
    paddingVertical: 5,
    borderBottomColor: '#999',
    borderBottomWidth: 0.5,
  },
  media: {
    padding: 15,
    backgroundColor: '#a5d6a7',
    borderRadius: 8,
  },
  subtitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
  },
});
