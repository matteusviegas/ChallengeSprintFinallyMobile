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
import { styles } from '../../styles/login'

import userIcon from '@/assets/icons/user.png';
import lockIcon from '@/assets/icons/lock.png';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/contexts/AuthContext';
import { apiLogin } from '@/services/apiService';

export default function TelaLogin() {
  const router = useRouter();
  
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    try {
      const { token } = await apiLogin({email, senha});

      login({'email': email}, token)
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
        <View style={styles.brandArea}>
          <Text style={styles.title}>
            Saúde não é tendência — é estratégia.
          </Text>
          <Text style={styles.subtitle}>E você acaba de ganhar uma!</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Image source={userIcon} style={styles.icon} />
            <TextInput
              placeholder='E-mail'
              value={email}
              onChangeText={setEmail}
              keyboardType='email-address'
              placeholderTextColor='#DFF7EA'
              style={styles.inputText}
              autoCapitalize='none'
              autoCorrect={false}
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

          <Pressable onPress={handleLogin} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Entrar</Text>
          </Pressable>

          <View style={styles.rowBetween}>
            <TouchableOpacity onPress={() => router.push('/Cadastro')}>
              <Text style={[styles.linkText, styles.linkAccent]}>
                Não tem uma conta? Crie uma.
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
