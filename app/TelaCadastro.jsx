import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function TelaLogin() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Tela Login</Text>

      <Button
        title="Voltar"
        onPress={() => router.back()}
      />
    </View>
  );
}
