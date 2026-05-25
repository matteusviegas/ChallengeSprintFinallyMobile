import { styles } from "@/styles/meuPerfil";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import userIcon from "@/assets/icons/user.png";
import mailIcon from "@/assets/icons/mail.png";
import lockIcon from '@/assets/icons/lock.png';
import { useAuth } from "@/contexts/AuthContext";
import { UsuarioPerfil } from "@/type";
import { apiLogin, atualizaUsuario, deletarUsuario, getMe } from "@/services/apiService";

export default function MeuPerfil() {
  const router = useRouter();

  const { token, login, logout, isLoading } = useAuth();

  const [usuario, setUsuario] = useState<UsuarioPerfil | null>(null);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleEditar = async () => {
    if (!usuario) {
      Alert.alert('Erro', 'O usuário deve estar carregado para fazer isso.');
      return;
    }

    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    try {
      await atualizaUsuario({id: usuario.id, token: token!, body: { nome, email, senha}})

      const { token: newToken } = await apiLogin({email, senha});
      login({'email': email}, newToken)

      setSenha("");
      Alert.alert('Sucesso', 'Seus dados foram atualizados com sucesso!.');
    } catch(error: any) {
      Alert.alert('Erro', error.message);
      console.error(error);
    }
  };

  const handleExcluirConta = async () => {
     Alert.alert(
      "Excluir conta",
      "Tem certeza que deseja excluir sua conta? Essa ação não pode ser desfeita.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await deletarUsuario(token!, usuario!.id);
              await logout();
              router.replace("/Login");
            } catch (error) {
              Alert.alert(
                "Erro",
                "Ocorreu um erro ao tentarmos excluir sua conta."
              );
              console.error(error);
            }
          },
        },
      ]
    );
  }

  useEffect(() => {
    const carregaDados = async () => {
      if (isLoading || !token) return;

      try {
        const data = await getMe(token!);

        setUsuario(data);
        setNome(data.nome);
        setEmail(data.email);
      } catch(error: any) {
        Alert.alert('Erro', error.message);
        console.error(error);

        if (error.message === 'Você precisa fazer login novamente.') {
          logout();
          router.push('/Login')
        }
      }
    };

    carregaDados();
  }, [token, logout, isLoading, router]);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.topVoltar} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color="#fff" />
        <Text style={styles.topVoltarTexto}>Voltar</Text>
      </TouchableOpacity>

      {isLoading ? (
        <Text>Carregando...</Text>
      ) : (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.formContainer}
        >
          <Text style={styles.formTitle}>Esses são seus dados</Text>
          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Image source={userIcon} style={styles.icon} />
              <TextInput
                placeholder="Nome de usuário"
                value={nome}
                onChangeText={setNome}
                placeholderTextColor="#DFF7EA"
                style={styles.inputText}
              />
            </View>

            <View style={styles.inputContainer}>
              <Image source={mailIcon} style={styles.icon} />
              <TextInput
                placeholder="E-mail"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                placeholderTextColor="#DFF7EA"
                style={styles.inputText}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
            <Image source={lockIcon} style={styles.icon} />
            <TextInput
              placeholder='Senha Atual'
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
              placeholderTextColor='#DFF7EA'
              style={styles.inputText}
            />
          </View>

            <TouchableOpacity
              onPress={handleEditar}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>Salvar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                router.push("/QuestionarioSaude");
              }}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>
                Responder Questionario de Saúde
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                router.replace('/Login');
                logout();
              }}
              style={[styles.primaryButton, styles.redButton]}
            >
              <Text style={styles.primaryButtonText}>Sair</Text>
            </TouchableOpacity>

            <View style={styles.rowBetween}>
              <TouchableOpacity onPress={handleExcluirConta}>
                <Text style={[styles.linkText, styles.linkAccent]}>
                  Excluir minha conta.
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      )}
    </View>
  );
}
