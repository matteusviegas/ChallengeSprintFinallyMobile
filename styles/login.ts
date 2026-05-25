import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#000",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  brandArea: {
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 6,
  },
  form: {
    width: "100%",
    alignItems: "center",
    marginTop: 10,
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
    paddingHorizontal: 36,
    borderRadius: 16,
    marginTop: 10,
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    textAlign: "center",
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
    color: "#00C06B",
    fontWeight: "800",
  },
  backButton: {
    backgroundColor: "#059a55",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
