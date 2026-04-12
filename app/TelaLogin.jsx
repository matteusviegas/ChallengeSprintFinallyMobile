import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import userIcon from "../src/assets/icons/User.png";
import lockIcon from "../src/assets/icons/lock.png";
import { auth } from "../src/services/firebase";

export default function TelaLogin() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        senha,
      );

      Alert.alert(
        "Sucesso",
        `Login realizado com ${userCredential.user.email}!`,
      );
      router.push("/TelaUsuario");
    } catch (error) {
      let mensagem = "Erro ao fazer login.";

      if (error.code === "auth/invalid-credential") {
        mensagem = "E-mail ou senha incorretos.";
      } else if (error.code === "auth/invalid-email") {
        mensagem = "E-mail inválido.";
      } else if (error.code === "auth/network-request-failed") {
        mensagem = "Erro de conexão com a internet.";
      }

      Alert.alert("Erro", mensagem);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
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
              placeholder="E-mail"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholderTextColor="#DFF7EA"
              style={styles.inputText}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={lockIcon} style={styles.icon} />
            <TextInput
              placeholder="Senha"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
              placeholderTextColor="#DFF7EA"
              style={styles.inputText}
            />
          </View>

          <Pressable onPress={handleLogin} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Entrar</Text>
          </Pressable>

          <View style={styles.rowBetween}>
            <TouchableOpacity onPress={() => router.push("/TelaCadastro")}>
              <Text style={styles.linkText}>
                Não tem uma <Text style={styles.linkAccent}>conta?</Text>
              </Text>
            </TouchableOpacity>

            <Pressable onPress={() => router.back()} style={styles.backButton}>
              <Text style={styles.backButtonText}>Voltar</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#000",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  brandArea: {
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 6,
  },
  form: {
    width: "100%",
    alignItems: "center",
    marginTop: 10,
    gap: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "85%",
    backgroundColor: "#0f2f24",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#ffffff22",
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 12,
    tintColor: "#DFF7EA",
  },
  inputText: {
    flex: 1,
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  primaryButton: {
    backgroundColor: "#00C06B",
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 16,
    marginTop: 10,
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    textAlign: "center",
  },
  rowBetween: {
    width: "85%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  linkText: {
    color: "#fff",
    fontWeight: "600",
  },
  linkAccent: {
    color: "#00C06B",
    fontWeight: "800",
  },
  backButton: {
    backgroundColor: "#059a55",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
