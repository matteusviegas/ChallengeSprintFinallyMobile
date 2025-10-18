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

// Importando os ícones locais
import userIcon from '../src/assets/icons/User.png';
import { default as confirmIcon, default as senhaIcon } from '../src/assets/icons/lock.png';
import emailIcon from '../src/assets/icons/mail.png';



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
    router.push('/TelaLogin');
  };

  // ✅ Estilos
  const inputContainerStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
    backgroundColor: '#98E398',
    borderColor: '#fff',
  };

  const inputTextStyle = {
    flex: 1,
    color: '#2AAD7F',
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
      {/* ✅ ÁREA DAS 2 IMAGENS NO TOPO */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          marginBottom: 20,
        }}
      >
        {/* ✅ Imagem 1 - troque o link ou use import */}
        <Image
          source={{ uri: 'https://via.placeholder.com/150' }} // <-- COLOQUE SUA URL AQUI
          // source={imgTopo1}  // <-- OU use import local
          style={{
            width: '48%',
            height: 100,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#fff',
          }}
        />

        {/* ✅ Imagem 2 */}
        <Image
          source={{ uri: 'https://via.placeholder.com/150' }} // <-- TROQUE AQUI
          // source={imgTopo2}
          style={{
            width: '48%',
            height: 100,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#fff',
          }}
        />
      </View>

      {/* ✅ TÍTULO */}
      <Text
        style={{
          fontSize: 24,
          marginBottom: 20,
          color: '#fff',
          fontFamily: 'Poppins',
          fontWeight: 'bold',
        }}
      >
        Insira seus dados
      </Text>

      {/* Nome */}
      <View style={inputContainerStyle}>
        <Image source={userIcon} style={iconStyle} />
        <TextInput
          placeholder="Nome de usuário:"
          value={nome}
          onChangeText={setNome}
          style={inputTextStyle}
          placeholderTextColor="#2AAD7F"
        />
      </View>

      {/* Email */}
      <View style={inputContainerStyle}>
        <Image source={emailIcon} style={iconStyle} />
        <TextInput
          placeholder="E-mail:"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          style={inputTextStyle}
          placeholderTextColor="#2AAD7F"
        />
      </View>

      {/* Senha */}
      <View style={inputContainerStyle}>
        <Image source={senhaIcon} style={iconStyle} />
        <TextInput
          placeholder="Senha:"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          style={inputTextStyle}
          placeholderTextColor="#2AAD7F"
        />
      </View>

      {/* Confirmar Senha */}
      <View style={inputContainerStyle}>
        <Image source={confirmIcon} style={iconStyle} />
        <TextInput
          placeholder="Confirmar Senha:"
          value={confirmSenha}
          onChangeText={setConfirmSenha}
          secureTextEntry
          style={inputTextStyle}
          placeholderTextColor="#2AAD7F"
        />
      </View>

      {/* Termos */}
      <TouchableOpacity
        onPress={() => setAceitaTermos(!aceitaTermos)}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 20,
          paddingHorizontal: 10,
        }}
      >
        <View
          style={{
            width: 15,
            height: 15,
            borderWidth: 1,
            borderColor: '#fff',
            marginRight: 10,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: aceitaTermos ? '#98E398' : '#000',
          }}
        >
          {aceitaTermos && <Text style={{ color: '#000' }}>✓</Text>}
        </View>
        <Text
          style={{
            color: '#98E398',
            fontFamily: 'Poppins',
            fontWeight: 'bold',
          }}
        >
          Ao continuar, você aceita nossa Política de Privacidade e Termos de Uso
        </Text>
      </TouchableOpacity>

      {/* Botão Cadastrar */}
      <Pressable
        onPress={handleCadastrar}
        style={{
          backgroundColor: '#98E398',
          paddingVertical: 14,
          paddingHorizontal: 40,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: '#fff',
        }}
      >
        <Text
          style={{
            color: '#000',
            fontFamily: 'Poppins',
            fontWeight: 'bold',
            fontSize: 16,
            textAlign: 'center',
          }}
        >
          Cadastrar
        </Text>
      </Pressable>

      {/* Link para login */}
      <TouchableOpacity
        onPress={() => router.push('/TelaLogin')}
        style={{ marginTop: 20 }}
      >
        <Text
          style={{
            color: '#fff',
            fontFamily: 'Poppins',
            fontWeight: 'bold',
          }}
        >
          Já tem uma conta? <Text style={{ color: '#98E398' }}>login</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
