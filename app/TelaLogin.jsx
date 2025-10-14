// TelaLogin.js
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TelaLogin() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    Alert.alert('Sucesso', 'Login realizado!');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        style={{ width: '20%', borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        style={{ width: '20%', borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 }}
      />

      <Button title="Entrar" onPress={handleLogin} />

      <TouchableOpacity onPress={() => router.push('/TelaCadastro')} style={{ marginTop: 20 }}>
        <Text style={{ color: 'blue' }}>Não tem uma conta? Cadastre-se</Text>

      </TouchableOpacity>
    </View>
  );
}
