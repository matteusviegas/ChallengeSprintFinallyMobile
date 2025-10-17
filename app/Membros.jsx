import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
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
        <Text style={styles.title}>Nosso Time</Text>
        <Text style={styles.subtitle}>Conheça melhor quem está por trás da NUTRICODE</Text>

        <ImageBackground source={fundo} style={styles.card} imageStyle={styles.cardBackground}>
          <Image source={lucasImg} style={styles.avatar} />
          <View>
            <Text style={styles.name}>LUCAS SIQUEIRA</Text>
            <Text style={styles.info}>LucasSiqueira1910</Text>
            <Text style={styles.rm}>RM: 561914</Text>
          </View>
        </ImageBackground>

        <ImageBackground source={fundo} style={styles.card} imageStyle={styles.cardBackground}>
          <Image source={matteusImg} style={styles.avatar} />
          <View>
            <Text style={styles.name}>MATTEUS VIEGAS</Text>
            <Text style={styles.info}>From Edit DevOps | Java</Text>
            <Text style={styles.rm}>RM: 561090</Text>
          </View>
        </ImageBackground>

        <ImageBackground source={fundo} style={styles.card} imageStyle={styles.cardBackground}>
          <Image source={sulamitaImg} style={styles.avatar} />
          <View>
            <Text style={styles.name}>SULAMITA VIEGAS</Text>
            <Text style={styles.info}>Web Designer | QA | UX/UI Quality</Text>
            <Text style={styles.rm}>RM: 561089</Text>
          </View>
        </ImageBackground>

        <Text style={styles.section}>SKILLS</Text>
        <Text style={styles.text}>JavaScript, Node.js, React, C#, Cloud, Banco de Dados</Text>

        <Text style={styles.section}>Parceiros</Text>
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
    padding: 20,
    alignItems:'center',
    width:'100%',
    backgroundColor: 'rgba(14, 30, 28, 0.8)',
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    color: '#9FE870',
    textAlign: 'center',
    marginBottom: 15,
  },
  card: {
    flexDirection: 'row',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    overflow: 'hidden',
  },
  cardBackground: {
    borderRadius: 10,
    opacity: 0.2, 
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 10,
  },
  name: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  info: {
    color: '#9FE870',
  },
  rm: {
    color: '#ccc',
    fontSize: 12,
  },
  section: {
    color: '#9FE870',
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 15,
  },
  text: {
    color: 'white',
    marginBottom: 10,
  },
});
