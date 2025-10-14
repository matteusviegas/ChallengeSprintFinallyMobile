// TelaCadastro.js
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TelaCadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmSenha, setConfirmSenha] = useState('');
  const [aceitaTermos, setAceitaTermos] = useState(false);

  const handleCadastrar = () => {
    if (!nome || !email || !senha || !confirmSenha) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }
    if (senha !== confirmSenha) {
      Alert.alert('Erro', 'As senhas não coincidem!');
      return;
    }
    if (!aceitaTermos) {
      Alert.alert('Erro', 'Você precisa aceitar os termos!');
      return;
    }

    Alert.alert('Sucesso', 'Cadastro realizado!');
    router.push('/TelaLogin'); // Navega para login
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Cadastro</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={{ width: '20%', borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 }}
      />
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
      <TextInput
        placeholder="Confirmar Senha"
        value={confirmSenha}
        onChangeText={setConfirmSenha}
        secureTextEntry
        style={{ width: '20%', borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 }}
      />

      {/* Checkbox customizado */}
      <TouchableOpacity
        onPress={() => setAceitaTermos(!aceitaTermos)}
        style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}
      >
        <View style={{
          width: 20,
          height: 20,
          borderWidth: 1,
          borderColor: '#000',
          marginRight: 10,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: aceitaTermos ? 'black' : 'white'
        }}>
          {aceitaTermos && <Text style={{ color: 'white' }}>✓</Text>}
        </View>
        <Text>Aceito os termos</Text>
      </TouchableOpacity>

      <Button title="Cadastrar" onPress={handleCadastrar} />

      <TouchableOpacity onPress={() => router.push('/TelaLogin')} style={{ marginTop: 20 }}>
        <Text style={{ color: 'blue' }}>Já tem uma conta? Faça login</Text>
      </TouchableOpacity>
    </View>
  );
}
