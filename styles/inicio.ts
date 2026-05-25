import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#004D40",
    alignItems: "center",
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
    color: "#ffffff",
    fontWeight: 700,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#98E398",
    width: "45%",
    height: 120,
    borderRadius: 10,
    marginBottom: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: {
    color: "black",
    marginTop: 10,
    fontSize: 16,
  },
});
