import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../../styles/inicio';
import { cards } from '@/constants';

export default function Inicio() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Selecione o campo desejado</Text>

      <View style={styles.grid}>
        {cards.map((card, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => router.push(card.rota)}
          >
            <MaterialIcons name={card.icone} size={40} color='black' />
            <Text style={styles.cardText}>{card.nome}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
