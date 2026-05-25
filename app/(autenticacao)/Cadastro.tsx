import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from '@/styles/cadastro';

import userIcon from '@/assets/icons/user.png';
import lockIcon from '@/assets/icons/lock.png';
import mailIcon from '@/assets/icons/mail.png';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/contexts/AuthContext';
import { apiLogin, novoUsuario } from '@/services/apiService';

export default function Cadastro() {
  const router = useRouter();

  const { login } = useAuth();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmSenha, setConfirmSenha] = useState('');
  const [aceitaTermos, setAceitaTermos] = useState(false);

  const handleCadastrar = async () => {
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

    try {
      await novoUsuario({nome, email, senha})
      const { token } = await apiLogin({email, senha})

      login({'email': email}, token);
      router.replace('/Inicio');
    } catch (error: any) {
      Alert.alert('Erro', error.message);
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle='light-content' backgroundColor='#000' />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <Text style={styles.formTitle}>Insira seus dados</Text>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Image source={userIcon} style={styles.icon} />
            <TextInput
              placeholder='Nome de usuário'
              value={nome}
              onChangeText={setNome}
              placeholderTextColor='#DFF7EA'
              style={styles.inputText}
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={mailIcon} style={styles.icon} />
            <TextInput
              placeholder='E-mail'
              value={email}
              onChangeText={setEmail}
              keyboardType='email-address'
              placeholderTextColor='#DFF7EA'
              style={styles.inputText}
              autoCapitalize='none'
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={lockIcon} style={styles.icon} />
            <TextInput
              placeholder='Senha'
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
              placeholderTextColor='#DFF7EA'
              style={styles.inputText}
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={lockIcon} style={styles.icon} />
            <TextInput
              placeholder='Confirmar senha'
              value={confirmSenha}
              onChangeText={setConfirmSenha}
              secureTextEntry
              placeholderTextColor='#DFF7EA'
              style={styles.inputText}
            />
          </View>

          <TouchableOpacity
            onPress={() => setAceitaTermos(!aceitaTermos)}
            style={styles.termsRow}
          >
            <View
              style={[styles.checkbox, aceitaTermos && styles.checkboxChecked]}
            >
              {aceitaTermos && <Text style={styles.checkboxTick}>✓</Text>}
            </View>
            <Text style={styles.termsText}>
              Ao continuar, você aceita nossa Política de Privacidade e Termos
              de Uso
            </Text>
          </TouchableOpacity>

          <Pressable onPress={handleCadastrar} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Cadastrar</Text>
          </Pressable>

          <View style={styles.rowBetween}>
            <TouchableOpacity onPress={() => router.push('/Login')}>
              <Text style={[styles.linkText, styles.linkAccent]}>
                Já tem uma conta? Faça login.
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
