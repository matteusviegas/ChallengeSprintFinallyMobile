import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#004D40',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    color: '#00E676',
    marginBottom: 6,
    marginTop: 10,
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#E0F2F1',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    color: '#004D40',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#00E676',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#004D40',
    fontSize: 18,
    fontWeight: '700',
  },
  resultBox: {
    marginTop: 20,
    backgroundColor: '#1F3A37',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  resultText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  resultSub: {
    color: '#E0F2F1',
    fontSize: 16,
    marginTop: 5,
  },
});
