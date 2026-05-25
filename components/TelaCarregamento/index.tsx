import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./styles";
import { useRouter } from "expo-router";

export default function TelaCarregamento() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.texto}>Carregando...</Text>
      <TouchableOpacity style={styles.botao} onPress={() => router.back()}>
        <Text style={styles.botaoTexto}>Voltar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
