import TelaCarregamento from "@/components/TelaCarregamento";
import { carregaReceita } from "@/services/apiService";
import { styles } from "@/styles/receita";
import { ReceitaDetail } from "@/type";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";

export default function Receita() {
  const router = useRouter();

  const { id } = useLocalSearchParams<{ id: string }>();

  const { data, isLoading, isError } = useQuery<
    ReceitaDetail,
    Error
  >({
    queryKey: ["receitas", id],
    queryFn: () => carregaReceita(id),
  });

  if (isLoading) return <TelaCarregamento />;

  if (isError || !data) {
  return (
    <View style={styles.errorContainer}>
      <Ionicons
        name="alert-circle-outline"
        size={72}
        color="#FFCDD2"
      />

      <Text style={styles.errorTitle}>
        Ocorreu um erro
      </Text>

      <Text style={styles.errorText}>
        Não foi possível carregar a receita.
      </Text>

      <TouchableOpacity style={styles.botao} onPress={() => router.back()}>
        <Text style={styles.botaoTexto}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.topVoltar}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
          <Text style={styles.topVoltarTexto}>Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitulo}>{data.nome}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.descricao}>{data.descricao}</Text>

        <View style={styles.metricsContainer}>
          <View style={styles.metricCard}>
            <Ionicons name="time-outline" size={24} color="#FFFFFF" />

            <Text style={styles.metricValue}>{data.tempoPreparo} min</Text>

            <Text style={styles.metricLabel}>Preparo</Text>
          </View>

          <View style={styles.metricCard}>
            <Ionicons name="flame-outline" size={24} color="#FFFFFF" />

            <Text style={styles.metricValue}>{data.valorCalorico}</Text>

            <Text style={styles.metricLabel}>kcal</Text>
          </View>

          <View style={styles.metricCard}>
            <MaterialCommunityIcons
              name="food-steak"
              size={24}
              color="#FFFFFF"
            />

            <Text style={styles.metricValue}>{data.proteinaTotal}g</Text>

            <Text style={styles.metricLabel}>Proteína</Text>
          </View>

          <View style={styles.metricCard}>
            <MaterialCommunityIcons
              name="bread-slice-outline"
              size={24}
              color="#FFFFFF"
            />

            <Text style={styles.metricValue}>{data.carboTotal}g</Text>

            <Text style={styles.metricLabel}>Carboidrato</Text>
          </View>

          <View style={styles.metricCard}>
            <MaterialCommunityIcons
              name="water-outline"
              size={24}
              color="#FFFFFF"
            />

            <Text style={styles.metricValue}>{data.gorduraTotal}g</Text>

            <Text style={styles.metricLabel}>Gordura</Text>
          </View>

          <View style={styles.metricCard}>
            <MaterialCommunityIcons
              name="chart-line"
              size={24}
              color="#FFFFFF"
            />

            <Text style={styles.metricValue}>{data.indiceGlicemico}</Text>

            <Text style={styles.metricLabel}>Índice G.</Text>
          </View>
        </View>

        <Text style={styles.subtitulo}>Modo de preparo</Text>
        <Text style={styles.texto}>{data.modoPreparo}</Text>
      </View>
    </View>
  );
}
