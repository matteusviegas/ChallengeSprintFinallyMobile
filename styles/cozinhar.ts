import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#004D40",
  },
  headerContainer: {
    width: "100%",
    marginTop: 40,
    marginBottom: 20,
    alignItems: "center",
    position: "relative",
    minHeight: 50,
  },
  topVoltar: {
    backgroundColor: "#00796B",
    padding: 8,
    borderRadius: 10,
    flexDirection: "row",
    position: "absolute",
    left: 0,
  },
  topVoltarTexto: {
    color: "#FFFFFF",
    marginLeft: 6,
    fontWeight: "700",
  },
  headerTitulo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#ffffff",
  },
  receitaCard: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#00796B",
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
  },
  iconeContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#009688",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  receitaConteudo: {
    flex: 1,
  },
  receitaNome: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  receitaInfos: {
    flexDirection: "row",
    gap: 12,
  },
  receitaInfoTexto: {
    color: "#E0F2F1",
    fontSize: 14,
    fontWeight: "500",
  },
  errorTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 16,
  },
  errorText: {
    color: "#B2DFDB",
    fontSize: 16,
    marginTop: 8,
    textAlign: "center",
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#004D40",
  },
  botao: {
    backgroundColor: '#00796B',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  botaoTexto: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: 700,
  },
});
