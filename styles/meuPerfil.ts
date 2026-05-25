import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#004D40',
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topVoltar: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    backgroundColor: '#00796B',
    padding: 8,
    borderRadius: 10,
    position: 'absolute',
    top: 40,
    left: 20,
  },
  topVoltarTexto: {
    color: '#FFFFFF',
    marginLeft: 6,
    fontWeight: '700',
  },
  formContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  formTitle: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  form: {
    width: "100%",
    alignItems: "center",
    gap: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "85%",
    backgroundColor: "#0f2f24",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#ffffff22",
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 12,
    tintColor: "#DFF7EA",
  },
  inputText: {
    flex: 1,
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  primaryButton: {
    backgroundColor: "#00C06B",
    paddingVertical: 14,
    borderRadius: 16,
    marginTop: 10,
    alignItems: "center",
    alignSelf: "stretch",
  },
  primaryButtonText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 16,
    textAlign: "center",
  },
  redButton: {
    backgroundColor: "#E84C5B",
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  linkText: {
    color: "#fff",
    fontWeight: "600",
  },
  linkAccent: {
    color: "#E84C5B",
    fontWeight: "800",
  },
});
