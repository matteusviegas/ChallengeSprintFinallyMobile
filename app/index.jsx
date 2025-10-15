import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function IndexScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Tela Inicial</Text>

      <Button
        title="Cadastro"
        onPress={() => router.push('./TelaCadastro')} // caminho correto
      />

      <Button
        title="Login"
        onPress={() => router.push('./TelaLogin')} // aponta para a tela de login
      />

      
      <Button
        title="Home"
        onPress={() => router.push('./Home')} // aponta para a tela de login
      />

      <Button
        title="DashBoard"
        onPress={() => router.push('./DashBoard')} // aponta para a tela de login
      />


      
      <Button
        title="Membros"
        onPress={() => router.push('./Membros')} // aponta para a tela de login
      />
    </View>
  );
}
