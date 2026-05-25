import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#1B1F27', // fundo escuro neutro
  },
  btnVoltar: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 20,
    backgroundColor: '#4CE36C',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  btnVoltarText: {
    color: '#0B0B0B',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 6,
  },
  title: {
    color: '#E1E1E6',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    color: '#4CE36C',
    textAlign: 'center',
    marginBottom: 25,
    fontSize: 18,
    fontStyle: 'italic',
  },
  card: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    backgroundColor: '#2C313A', // card escuro suave
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
    width: '100%',
  },
  cardText: {
    flex: 1,
    justifyContent: 'center',
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
    borderWidth: 2,
    borderColor: '#4CE36C', // verde neon
  },
  name: {
    color: '#4CE36C', // verde neon
    fontSize: 20,
    fontWeight: 'bold',
  },
  info: {
    color: '#E1E1E6',
    fontSize: 16,
    marginTop: 2,
  },
  rm: {
    color: '#A5A5AF',
    fontSize: 14,
    marginTop: 2,
  },
  section: {
    color: '#4CE36C', // mesma cor dos nomes
    fontWeight: 'bold',
    fontSize: 24,
    marginTop: 30,
    marginBottom: 10,
    textAlign: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
});