import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function IndexScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Tela Inicial</Text>

      <Button
        title="Cadastro"
        onPress={() => router.push('./TelaCadastro')} 
      />

      <Button
        title="Login"
        onPress={() => router.push('./TelaLogin')} 
      />

      
      <Button
        title="Home"
        onPress={() => router.push('./Home')} 
      />

      <Button
        title="DashBoard"
        onPress={() => router.push('./DashBoard')} 
      />


      
      <Button
        title="Membros"
        onPress={() => router.push('./Membros')} 
      />
    </View>
  );
}
