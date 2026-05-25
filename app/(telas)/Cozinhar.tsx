import TelaCarregamento from "@/components/TelaCarregamento";
import { styles } from "@/styles/cozinhar";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { Receita } from "@/type";
import { listarReceitas } from "@/services/apiService";

export default function Cozinhar() {
  const router = useRouter();

  const {
    data: receitas = [],
    isLoading,
    isError,
  } = useQuery<Receita[], Error>({
    queryKey: ["receitas"],
    queryFn: listarReceitas,
  });

  if (isLoading) return <TelaCarregamento />;

  return (
    <View style={styles.container}>
      {isError ? (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={72} color="#FFCDD2" />

          <Text style={styles.errorTitle}>Ocorreu um erro</Text>

          <Text style={styles.errorText}>
            Não foi possível carregar as receitas.
          </Text>

          <TouchableOpacity style={styles.botao} onPress={() => router.back()}>
            <Text style={styles.botaoTexto}>Voltar</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={receitas}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                router.push({ pathname: "/Receita", params: { id: item.id } });
              }}
              style={styles.receitaCard}
            >
              <View style={styles.iconeContainer}>
                <Ionicons name="restaurant" size={28} color="#FFFFFF" />
              </View>
              <View style={styles.receitaConteudo}>
                <Text style={styles.receitaNome}>{item.nome}</Text>

                <View style={styles.receitaInfos}>
                  <Text style={styles.receitaInfoTexto}>
                    {item.tempoPreparo} min
                  </Text>

                  <Text style={styles.receitaInfoTexto}>
                    {item.valorCalorico} kcal
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
          ListHeaderComponent={() => (
            <View style={styles.headerContainer}>
              <TouchableOpacity
                style={styles.topVoltar}
                onPress={() => router.back()}
              >
                <Ionicons name="arrow-back" size={22} color="#fff" />
                <Text style={styles.topVoltarTexto}>Voltar</Text>
              </TouchableOpacity>

              <Text style={styles.headerTitulo}>Receitas</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
