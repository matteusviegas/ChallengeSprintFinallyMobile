import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TelaHome() {
  const cards = [
    { nome: 'Perfil', icone: 'person', rota: './TelaPerfil' },
        { nome: 'Glicemi', icone: 'person', rota: './Glicemia' },

        { nome: 'pratadas', icone: 'restaurant', rota: './ListadePratos' },
    { nome: 'Cozinha', icone: 'restaurant', rota: './TelaCozinha' },
    { nome: 'Cuidados', icone: 'healing', rota: './Cuidados' },
    { nome: 'Equipe', icone: 'lightbulb', rota: '/Membros' },
    { nome: 'Sugestão', icone: 'help', rota: '/Sugestao' },
     { nome: 'Persoalizaacooo', icone: 'help', rota: './TelaPersonalizacao' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Selecione o campo 
desejado        </Text>

      <View style={styles.grid}>
        {cards.map((card, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => router.push(card.rota)}
          >
            <MaterialIcons name={card.icone} size={40} color="black" />
            <Text style={styles.cardText}>{card.nome}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#98E398',
    width: '45%',
    height: 120,
    borderRadius: 10,
     toValue: 1.1,
    marginBottom: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardText: {
    color: 'black ',
    marginTop: 10,
    fontSize: 16,
  },
});
