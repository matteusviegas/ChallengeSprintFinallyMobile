import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity } from 'react-native';
import { styles } from '@/styles/sugestao';

export default function Sugestao() {
  const router = useRouter();

  const [sugestao, setSugestao] = useState('');

  const enviarSugestao = () => {
    if (sugestao.trim() === '') {
      Alert.alert('Aviso', 'Por favor, escreva algo antes de enviar.');
      return;
    }

    Alert.alert('Obrigado!', 'Sua sugestão foi enviada com sucesso.');
    setSugestao('');
    router.push('/Inicio');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.btnVoltar} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color="#fff" />
        <Text style={styles.btnVoltarText}>Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Sua OPINIÃO importa!</Text>
      <Text style={styles.subtitle}>
        Sua sugestão é importante para trazermos melhorias benéficas!
      </Text>

      <Text style={styles.label}>Envie aqui sua sugestão</Text>
      <TextInput
        style={styles.textArea}
        multiline
        numberOfLines={5}
        placeholder="Escreva aqui sua sugestão/reclamação"
        placeholderTextColor="#555"
        value={sugestao}
        onChangeText={setSugestao}
      />

      <TouchableOpacity style={styles.btnEnviar} onPress={enviarSugestao}>
        <Text style={styles.btnEnviarText}>ENVIAR SUGESTÃO</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
