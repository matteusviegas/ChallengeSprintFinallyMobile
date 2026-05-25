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
    marginBottom: 24,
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
    color: "#FFFFFF",
  },
  card: {
    width: "100%",
    backgroundColor: "#00796B",
    borderRadius: 18,
    padding: 18,
    gap: 12,
  },
  label: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginTop: 4,
  },
  input: {
    backgroundColor: "#009688",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    color: "#FFFFFF",
    fontSize: 16,
  },
  botao: {
    backgroundColor: "#00C06B",
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 14,
    alignItems: "center",
  },
  botaoTexto: {
    color: "#00382F",
    fontSize: 16,
    fontWeight: "700",
  },
});
