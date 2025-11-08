import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// 👇 Importações de imagens locais
import fundo from '../src/assets/img/Background2.png';
import lucasImg from '../src/assets/img/lucas.png';
import matteusImg from '../src/assets/img/matteus.jpg';
import sulamitaImg from '../src/assets/img/sulamita.jpg';

export default function NossoTimeScreen() {
  return (
    <ImageBackground source={fundo} style={styles.background} resizeMode="cover">
      <ScrollView contentContainerStyle={styles.container}>
        {/* Botão Voltar */}
        <TouchableOpacity style={styles.btnVoltar} onPress={() => router.push('/Home')}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
          <Text style={styles.btnVoltarText}>Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Nosso Time</Text>
        <Text style={styles.subtitle}>Conheça melhor quem está por trás da NUTRICODE</Text>

        {/* CARD LUCAS */}
        <View style={styles.card}>
          <Image source={lucasImg} style={styles.avatar} />
          <View style={styles.cardText}>
            <Text style={styles.name}>LUCAS SIQUEIRA</Text>
            <Text style={styles.info}>LucasSiqueira1910</Text>
            <Text style={styles.rm}>RM: 561914</Text>
          </View>
        </View>

        {/* CARD MATTEUS */}
        <View style={styles.card}>
          <Image source={matteusImg} style={styles.avatar} />
          <View style={styles.cardText}>
            <Text style={styles.name}>MATTEUS VIEGAS</Text>
            <Text style={styles.info}>From Edit DevOps | Java</Text>
            <Text style={styles.rm}>RM: 561090</Text>
          </View>
        </View>

        {/* CARD SULAMITA */}
        <View style={styles.card}>
          <Image source={sulamitaImg} style={styles.avatar} />
          <View style={styles.cardText}>
            <Text style={styles.name}>SULAMITA VIEGAS</Text>
            <Text style={styles.info}>Web Designer | QA | UX/UI Quality</Text>
            <Text style={styles.rm}>RM: 561089</Text>
          </View>
        </View>

        {/* SKILLS */}
        <Text style={styles.section}>SKILLS</Text>
        <Text style={styles.text}>JavaScript, Node.js, React, C#, Cloud, Banco de Dados</Text>

        {/* PARCEIROS */}
        <Text style={styles.section}>PARCEIROS</Text>
        <Text style={styles.text}>FIAP | Oracle | Microsoft | JetBrains | AWS</Text>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#1B1F27', // fundo escuro neutro
  },
  btnVoltar: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 20,
    backgroundColor: '#4CE36C',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  btnVoltarText: {
    color: '#0B0B0B',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 6,
  },
  title: {
    color: '#E1E1E6',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    color: '#4CE36C',
    textAlign: 'center',
    marginBottom: 25,
    fontSize: 18,
    fontStyle: 'italic',
  },
  card: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    backgroundColor: '#2C313A', // card escuro suave
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
    width: '100%',
  },
  cardText: {
    flex: 1,
    justifyContent: 'center',
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
    borderWidth: 2,
    borderColor: '#4CE36C', // verde neon
  },
  name: {
    color: '#4CE36C', // verde neon
    fontSize: 20,
    fontWeight: 'bold',
  },
  info: {
    color: '#E1E1E6',
    fontSize: 16,
    marginTop: 2,
  },
  rm: {
    color: '#A5A5AF',
    fontSize: 14,
    marginTop: 2,
  },
  section: {
    color: '#4CE36C', // mesma cor dos nomes
    fontWeight: 'bold',
    fontSize: 24,
    marginTop: 30,
    marginBottom: 10,
    textAlign: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
});
