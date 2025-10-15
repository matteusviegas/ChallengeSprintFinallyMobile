import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

export default function IMCScreen() {
  const [objetivo, setObjetivo] = React.useState(false);

  return (
    <ScrollView style={styles.container}>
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E1E1C', padding: 20 },
  title: { color: 'white', fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  tag: { backgroundColor: '#E95F8A', alignSelf: 'center', color: 'white', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10, marginVertical: 8 },
  card: { backgroundColor: '#1F3A37', padding: 15, borderRadius: 10, alignItems: 'center' },
  subTitle: { color: '#9FE870' },
  value: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  desc: { color: '#ccc', fontSize: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 },
  infoBox: { color: 'white', backgroundColor: '#1F3A37', padding: 10, borderRadius: 8, flex: 1, textAlign: 'center', marginHorizontal: 4 },
  section: { color: '#9FE870', fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  reportBox: { backgroundColor: '#1F3A37', padding: 10, borderRadius: 8, marginTop: 4 },
  text: { color: 'white' },
  graph: { backgroundColor: '#1F3A37', height: 120, borderRadius: 8, marginTop: 8, alignItems: 'center', justifyContent: 'center' },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 },
  switchText: { color: 'white', fontWeight: 'bold' },
});