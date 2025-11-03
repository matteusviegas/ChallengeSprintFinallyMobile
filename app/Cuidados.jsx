import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [notificacao, setNotificacao] = useState(true);
  const [categorias, setCategorias] = useState([]);

  const camposPadrao = ['nome', 'horario', 'repetir']; // padrão para novas categorias

  // Carregar dados salvos
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await AsyncStorage.getItem('registro');
        if (data) {
          const json = JSON.parse(data);
          setNotificacao(json.notificacao ?? true);
          setCategorias(json.categorias ?? []);
        } else {
          // Categorias iniciais
          setCategorias([
            {
              id: 1,
              nome: 'Medicamento',
              campos: { nome: '', horario: '', repetir: '' },
            },
            {
              id: 2,
              nome: 'Hidratação',
              campos: { horario: '', quantidade: '' },
            },
            {
              id: 3,
              nome: 'Refeição',
              campos: { horario: '', tipo: '' },
            },
            {
              id: 4,
              nome: 'Suplemento',
              campos: { horario: '', tipo: '' },
            },
            {
              id: 5,
              nome: 'Alergia',
              campos: { descricao: '' },
            },
          ]);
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
      const json = { notificacao, categorias };
      await AsyncStorage.setItem('registro', JSON.stringify(json));
      Alert.alert('Sucesso', 'Dados salvos!');
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível salvar os dados.');
    }
  };

  const atualizarCampo = (categoriaId, campo, valor) => {
    setCategorias((prev) =>
      prev.map((cat) =>
        cat.id === categoriaId
          ? { ...cat, campos: { ...cat.campos, [campo]: valor } }
          : cat
      )
    );
  };

  const adicionarCategoria = () => {
    Alert.prompt(
      'Nova Categoria',
      'Digite o nome da categoria:',
      (nomeCategoria) => {
        if (!nomeCategoria) return;

        // Cria campos padrão: nome, horário, repetir
        const novosCampos = {};
        camposPadrao.forEach((c) => (novosCampos[c] = ''));

        const novaCategoria = {
          id: categorias.length + 1,
          nome: nomeCategoria,
          campos: novosCampos,
        };
        setCategorias((prev) => [...prev, novaCategoria]);
      }
    );
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Registro de Glicemia e Hábitos</Text>

      <View style={styles.sectionNotificacao}>
        <Text style={styles.sectionTitle}>Notificações</Text>
        <Switch
          value={notificacao}
          onValueChange={setNotificacao}
          trackColor={{ false: '#999', true: '#4CE36C' }}
          thumbColor={notificacao ? '#0B0B0B' : '#fff'}
        />
      </View>

      {categorias.map((categoria) => (
        <View key={categoria.id} style={styles.greenSection}>
          <Text style={styles.categoriaTitle}>{categoria.nome}</Text>
          {Object.keys(categoria.campos).map((campo) => (
            <View key={campo} style={styles.section}>
              <Text style={styles.label}>
                {campo.charAt(0).toUpperCase() + campo.slice(1)}:
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { backgroundColor: notificacao ? '#fff' : '#ddd' },
                ]}
                value={categoria.campos[campo]}
                onChangeText={(valor) => atualizarCampo(categoria.id, campo, valor)}
                editable={notificacao}
                placeholder={`Digite ${campo}`}
              />
            </View>
          ))}
        </View>
      ))}

      <TouchableOpacity style={styles.botaoAdd} onPress={adicionarCategoria}>
        <Text style={styles.botaoText}>Adicionar Categoria</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botaoSalvar, !notificacao && { backgroundColor: '#999' }]}
        onPress={salvarDados}
        disabled={!notificacao}
      >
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
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#fff',
    textAlign: 'center',
  },
  sectionNotificacao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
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
    width: '100%',
    marginBottom: 20,
  },
  categoriaTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0B0B0B',
    marginBottom: 10,
  },
  section: {
    marginBottom: 15,
  },
  label: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 5,
    padding: 8,
    color: '#000',
  },
  botaoSalvar: {
    backgroundColor: '#FF5733',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
    width: '100%',
  },
  botaoAdd: {
    backgroundColor: '#4CE36C',
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
    width: '100%',
  },
  botaoText: {
    color: '#0B0B0B',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
});
