import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// 👇 Importando os ícones locais (.png)
import usuarioIcon from '../src/assets/icons/lock.png';
import userIcon from '../src/assets/icons/User.png';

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

  // 👇 Estilo compartilhado para os campos com ícone
  const inputContainerStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
    backgroundColor: '#2AAD7F',
    borderColor: '#fff',
  };

  const inputTextStyle = {
    flex: 1,
    color: '#ffff',
    fontFamily: 'Poppins',
    fontWeight: 'bold',
  };

  const iconStyle = {
    width: 20,
    height: 20,
    marginRight: 10,
    resizeMode: 'contain',
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
        padding: 20,
        backgroundColor: '#000',
      }}
    >
      <Text
        style={{
          fontSize: 15,
          marginBottom: 2,
          padding:'0px',
          color: '#fff',
          fontFamily: 'Poppins',
          fontWeight: 'bold',
        }}
      >
       Saúde não é tendência —  
       é estratégia.
      </Text>
<Text
        style={{
          fontSize: 15,
          color: '#fff',
          fontFamily: 'Poppins',
          fontWeight: 'bold',
        }}
      >E você acaba de ganhar uma!</Text>
      {/* Campo Email com Ícone */}
      <View style={inputContainerStyle}>
        <Image source={userIcon} style={iconStyle} />
        <TextInput
          placeholder="E-mail:"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          style={inputTextStyle}
          placeholderTextColor="#ffff"
        />
      </View>

      {/* Campo Senha com Ícone */}
      <View style={inputContainerStyle}>
        <Image source={usuarioIcon} style={iconStyle} />
        <TextInput
          placeholder="Senha:"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          style={inputTextStyle}
          placeholderTextColor="#fffff"
        />
      </View>

      {/* Botão Entrar */}
      <Pressable
        onPress={handleLogin}
        style={{
          backgroundColor: '#2AAD7F',
          paddingVertical: 14,
          paddingHorizontal: 40,
          borderRadius: 20,
          borderWidth: 1,
          marginTop: 10,
        }}
      >
        <Text
          style={{
            color: '#ffff',
            fontFamily: 'Poppins',
            fontWeight: 'bold',
            fontSize: 16,
            textAlign: 'center',
          }}
        >
          Entrar
        </Text>
      </Pressable>

      {/* Link para cadastro */}
      <TouchableOpacity
  onPress={() => router.push('/TelaCadastro')}
  style={{ marginTop: 20 }}
>
  <Text
    style={{
      color: '#fff',
      fontFamily: 'Poppins',
      fontWeight: 'bold',
    }}
  >
    Não tem uma <Text style={{ color: '#2AAD7F' }}>conta?</Text> 
  </Text>
</TouchableOpacity>

    </View>
  );
}
