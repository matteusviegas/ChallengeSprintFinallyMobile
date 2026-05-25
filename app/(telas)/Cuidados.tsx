import { styles } from "@/styles/cuidados";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as Notifications from "expo-notifications";

export default function Cuidados() {
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [horario, setHorario] = useState("");

  const handleNotificationLocal = async () => {
    if (!titulo.trim()) {
      Alert.alert("Erro", "Digite um título.");
      return;
    }

    const regex = /^([01]\d|2[0-3]):([0-5]\d)$/;

    if (!regex.test(horario)) {
      Alert.alert(
        "Horário inválido",
        "Digite no formato HH:MM"
      );
      return;
    }

    const [hour, minute] = horario.split(":").map(Number);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: titulo,
        body: "Está na hora do seu cuidado diário.",
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
      },
    });

    Alert.alert(
      "Sucesso",
      "Notificação agendada!"
    );

    setTitulo("");
    setHorario("");
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.topVoltar}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color="#fff"
          />

          <Text style={styles.topVoltarTexto}>
            Voltar
          </Text>
        </TouchableOpacity>

        <Text style={styles.headerTitulo}>
          Cuidados
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Nome do lembrete
        </Text>

        <TextInput
          value={titulo}
          onChangeText={setTitulo}
          placeholder="Ex: Tomar remédio"
          placeholderTextColor="#B2DFDB"
          style={styles.input}
        />

        <Text style={styles.label}>
          Horário
        </Text>

        <TextInput
          value={horario}
          onChangeText={setHorario}
          placeholder="08:30"
          placeholderTextColor="#B2DFDB"
          keyboardType="numbers-and-punctuation"
          maxLength={5}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.botao}
          onPress={handleNotificationLocal}
        >
          <Text style={styles.botaoTexto}>
            Agendar lembrete
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}