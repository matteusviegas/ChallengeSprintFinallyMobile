import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from '@/styles/equipe';

import fundo from '@/assets/images/Background2.png';
import lucasImg from '@/assets/images/lucas.png';
import matteusImg from '@/assets/images/matteus.jpg';
import sulamitaImg from '@/assets/images/sulamita.jpg';

export default function NossoTimeScreen() {
  const router = useRouter();

  return (
    <ImageBackground source={fundo} style={styles.background} resizeMode="cover">
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity style={styles.btnVoltar} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
          <Text style={styles.btnVoltarText}>Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Nosso Time</Text>
        <Text style={styles.subtitle}>Conheça melhor quem está por trás da NUTRICODE</Text>

        <View style={styles.card}>
          <Image source={lucasImg} style={styles.avatar} />
          <View style={styles.cardText}>
            <Text style={styles.name}>LUCAS SIQUEIRA</Text>
            <Text style={styles.info}>LucasSiqueira1910</Text>
            <Text style={styles.rm}>RM: 561914</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Image source={matteusImg} style={styles.avatar} />
          <View style={styles.cardText}>
            <Text style={styles.name}>MATTEUS VIEGAS</Text>
            <Text style={styles.info}>From Edit DevOps | Java</Text>
            <Text style={styles.rm}>RM: 561090</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Image source={sulamitaImg} style={styles.avatar} />
          <View style={styles.cardText}>
            <Text style={styles.name}>SULAMITA VIEGAS</Text>
            <Text style={styles.info}>Web Designer | QA | UX/UI Quality</Text>
            <Text style={styles.rm}>RM: 561089</Text>
          </View>
        </View>

        <Text style={styles.section}>SKILLS</Text>
        <Text style={styles.text}>JavaScript, Node.js, React, C#, Cloud, Banco de Dados</Text>

        <Text style={styles.section}>PARCEIROS</Text>
        <Text style={styles.text}>FIAP | Oracle | Microsoft | JetBrains | AWS</Text>
      </ScrollView>
    </ImageBackground>
  );
}
