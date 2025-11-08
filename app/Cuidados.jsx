import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const camposPadrao = ['nome', 'horario', 'tipo', 'quantidade', 'repetir'];

export default function Alarmes() {
  const [notificacoes, setNotificacoes] = useState([]);
  const animValues = useRef({}).current;

  useEffect(() => {
    const carregar = async () => {
      try {
        const dados = await AsyncStorage.getItem('notificacoes');
        if (dados) setNotificacoes(JSON.parse(dados));
      } catch (e) {
        console.log('Erro ao carregar notificações', e);
      }
    };
    carregar();
  }, []);

  const salvar = async () => {
    try {
      await AsyncStorage.setItem('notificacoes', JSON.stringify(notificacoes));
      Alert.alert('Sucesso', 'Notificações salvas!');
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível salvar as notificações.');
    }
  };

  const adicionarNotificacao = () => {
    const id = Date.now();
    const nova = {
      id,
      ativo: true,
      collapsed: false,
      campos: { nome: '', horario: '', tipo: '', quantidade: '', repetir: '' },
    };
    animValues[id] = new Animated.Value(0);
    setNotificacoes((prev) => [...prev, nova]);
    Animated.timing(animValues[id], {
      toValue: 1,
      duration: 360,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  };

  const atualizarCampo = (id, campo, valor) => {
    setNotificacoes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, campos: { ...n.campos, [campo]: valor } } : n))
    );
  };

  const descartarCampo = (id, campo) => {
    setNotificacoes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, campos: { ...n.campos, [campo]: undefined } } : n
      )
    );
  };

  const toggleAtivo = (id) => {
    setNotificacoes((prev) => prev.map((n) => (n.id === id ? { ...n, ativo: !n.ativo } : n)));
  };

  const toggleCollapsed = (id) => {
    setNotificacoes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, collapsed: !n.collapsed } : n))
    );
  };

  const removerNotificacao = (id) => {
    const anim = animValues[id] || new Animated.Value(1);
    Animated.timing(anim, {
      toValue: 0,
      duration: 220,
      easing: Easing.in(Easing.quad),
      useNativeDriver: true,
    }).start(() => {
      setNotificacoes((prev) => prev.filter((n) => n.id !== id));
      delete animValues[id];
    });
  };

  return (
    <View style={styles.fullContainer}>
      {/* Botão voltar para Home fixo */}
      <TouchableOpacity style={styles.btnVoltar} onPress={() => router.push('/Home')}>
        <Ionicons name="arrow-back" size={22} color="#fff" />
        <Text style={styles.btnVoltarText}>Home</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Alarmes e Notificações</Text>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {notificacoes.map((n) => {
          if (!animValues[n.id]) animValues[n.id] = new Animated.Value(1);
          const anim = animValues[n.id];
          const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] });
          const opacity = anim;

          return (
            <Animated.View
              key={n.id}
              style={[
                styles.card,
                { opacity, transform: [{ translateY }] },
                n.collapsed && styles.cardCollapsed,
              ]}
            >
              <View style={styles.headerRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>
                    {n.campos.nome?.trim() ? n.campos.nome : 'Nova Notificação'}
                  </Text>
                  <Text style={styles.cardHorario}>
                    {n.campos.horario?.trim() ? n.campos.horario : 'Horário não definido'}
                  </Text>
                </View>

                <View style={styles.headerControls}>
                  <Switch
                    value={n.ativo}
                    onValueChange={() => toggleAtivo(n.id)}
                    trackColor={{ false: '#999', true: '#4CE36C' }}
                  />

                  <TouchableOpacity onPress={() => toggleCollapsed(n.id)} style={styles.iconButton}>
                    <Text style={styles.iconButtonText}>{n.collapsed ? '✏️' : '✓'}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => removerNotificacao(n.id)} style={styles.trashBtn}>
                    <Text style={styles.trashText}>Remover</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {!n.collapsed && (
                <View style={styles.content}>
                  {camposPadrao.map(
                    (campo) =>
                      n.campos[campo] !== undefined && (
                        <View key={campo} style={styles.section}>
                          <Text style={styles.label}>
                            {campo.charAt(0).toUpperCase() + campo.slice(1)}
                          </Text>
                          <View style={styles.row}>
                            <TextInput
                              style={styles.input}
                              value={n.campos[campo]}
                              onChangeText={(v) => atualizarCampo(n.id, campo, v)}
                              placeholder={`Digite ${campo}`}
                              placeholderTextColor="#ccc"
                            />
                            <TouchableOpacity
                              onPress={() => descartarCampo(n.id, campo)}
                              style={styles.discardSmall}
                            >
                              <Text style={styles.discardSmallText}>remover</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      )
                  )}

                  <View style={styles.actionsRow}>
                    <TouchableOpacity onPress={() => toggleCollapsed(n.id)} style={styles.btnConcluir}>
                      <Text style={styles.btnConcluirText}>Concluir</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </Animated.View>
          );
        })}

        <View style={styles.footer}>
          <TouchableOpacity style={styles.botaoAdd} onPress={adicionarNotificacao}>
            <Text style={styles.botaoText}>➕ Criar Notificação</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoSalvar} onPress={salvar}>
            <Text style={styles.botaoText}>💾 Salvar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fullContainer: {
    flex: 1,
    backgroundColor: '#0F1112',
    paddingTop: 50,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 60,
    alignItems: 'center',
  },
  btnVoltar: {
    position: 'absolute',
    top: 10,
    left: 15,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
    padding: 6,
  },
  btnVoltarText: {
    color: '#fff',
    marginLeft: 6,
    fontWeight: '700',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 18,
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  card: {
    backgroundColor: '#143F36',
    width: '100%',
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  cardCollapsed: {
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  cardTitle: { fontSize: 18, fontWeight: '900', color: '#E9FFF6', marginBottom: 2 },
  cardHorario: { fontSize: 14, fontWeight: '800', color: '#BEECDC' },
  headerControls: { marginLeft: 12, alignItems: 'flex-end', justifyContent: 'space-between', height: 54 },
  iconButton: { marginTop: 6, padding: 6 },
  iconButtonText: { color: '#fff', fontSize: 16 },
  trashBtn: { marginTop: 6, paddingHorizontal: 6, paddingVertical: 4 },
  trashText: { color: '#FFB6B6', fontWeight: '700', fontSize: 12 },
  content: { marginTop: 12 },
  section: { marginBottom: 10 },
  label: { color: '#DFF6EE', fontWeight: '800', marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#2EE6A4',
    borderRadius: 8,
    padding: 10,
    flex: 1,
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  discardSmall: { marginLeft: 8, paddingHorizontal: 8, paddingVertical: 6, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.04)' },
  discardSmallText: { color: '#FFD7D7', fontWeight: '700', fontSize: 12 },
  actionsRow: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 },
  btnConcluir: { backgroundColor: '#2EE6A4', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 10 },
  btnConcluirText: { color: '#04392E', fontWeight: '900' },
  footer: { width: '100%', alignItems: 'center', marginTop: 6 },
  botaoAdd: { backgroundColor: '#21C77A', paddingVertical: 14, borderRadius: 14, marginBottom: 12, alignItems: 'center', width: '85%' },
  botaoSalvar: { backgroundColor: '#FF5252', paddingVertical: 14, borderRadius: 14, alignItems: 'center', width: '85%', marginBottom: 20 },
  botaoText: { color: '#fff', fontWeight: '900', fontSize: 16 },
});
