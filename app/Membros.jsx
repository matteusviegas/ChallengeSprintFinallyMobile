import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function NossoTimeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Nosso Time</Text>
      <Text style={styles.subtitle}>Conheça melhor quem está por trás da NUTRICODE</Text>

      <View style={styles.card}>
        <Image source={{ uri: 'https://via.placeholder.com/80' }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>LUCAS SIQUEIRA</Text>
          <Text style={styles.info}>LucasSiqueira1910</Text>
          <Text style={styles.rm}>RM: 561914</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Image source={{ uri: 'https://via.placeholder.com/80' }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>MATTEUS VIEGAS</Text>
          <Text style={styles.info}>From Edit DevOps | Java</Text>
          <Text style={styles.rm}>RM: 561090</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Image source={{ uri: 'https://via.placeholder.com/80' }} style={styles.avatar} />
<View>
          <Text style={styles.name}>SULAMITA VIEGAS</Text>
          <Text style={styles.info}>Web Designer | QA | UX/UI Quality</Text>
          <Text style={styles.rm}>RM: 561089</Text>
        </View>
      </View>

      <Text style={styles.section}>SKILLS</Text>
      <Text style={styles.text}>JavaScript, Node.js, React, C#, Cloud, Banco de Dados</Text>

      <Text style={styles.section}>Parceiros</Text>
      <Text style={styles.text}>FIAP | Oracle | Microsoft | JetBrains | AWS</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E1E1C', padding: 20 },
  title: { color: 'white', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 5 },
  subtitle: { color: '#9FE870', textAlign: 'center', marginBottom: 15 },
  card: { flexDirection: 'row', backgroundColor: '#1F3A37', padding: 10, borderRadius: 10, marginBottom: 10 },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 10 },
  name: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  info: { color: '#9FE870' },
  rm: { color: '#ccc', fontSize: 12 },
  section: { color: '#9FE870', fontWeight: 'bold', fontSize: 18, marginTop: 15 },
  text: { color: 'white', marginBottom: 10 }
});