import { router } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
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
import mailIcon from "../src/assets/icons/mail.png";
import { auth, db } from "../src/services/firebase";

export default function TelaCadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmSenha, setConfirmSenha] = useState("");
  const [aceitaTermos, setAceitaTermos] = useState(false);

  const handleCadastrar = async () => {
    if (!nome || !email || !senha || !confirmSenha) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    if (senha !== confirmSenha) {
      Alert.alert("Erro", "As senhas não coincidem!");
      return;
    }

    if (!aceitaTermos) {
      Alert.alert("Erro", "Você precisa aceitar os termos!");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        senha,
      );

      await setDoc(doc(db, "usuarios", userCredential.user.uid), {
        nome: nome,
        email: email,
      });

      Alert.alert("Sucesso", "Cadastro realizado com sucesso!");
      router.push("/TelaLogin");
    } catch (error) {
      let mensagem = "Erro ao cadastrar.";

      if (error.code === "auth/email-already-in-use") {
        mensagem = "Esse e-mail já está cadastrado.";
      } else if (error.code === "auth/invalid-email") {
        mensagem = "E-mail inválido.";
      } else if (error.code === "auth/weak-password") {
        mensagem = "A senha deve ter pelo menos 6 caracteres.";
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
        <View style={styles.topImagesRow}>
          <Image
            source={{ uri: "https://via.placeholder.com/150" }}
            style={styles.topImage}
          />
          <Image
            source={{ uri: "https://via.placeholder.com/150" }}
            style={styles.topImage}
          />
        </View>

        <Text style={styles.formTitle}>Insira seus dados</Text>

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
              placeholder="Senha"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
              placeholderTextColor="#DFF7EA"
              style={styles.inputText}
            />
          </View>

          <View style={styles.inputContainer}>
            <Image source={lockIcon} style={styles.icon} />
            <TextInput
              placeholder="Confirmar senha"
              value={confirmSenha}
              onChangeText={setConfirmSenha}
              secureTextEntry
              placeholderTextColor="#DFF7EA"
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
            <TouchableOpacity onPress={() => router.push("/TelaLogin")}>
              <Text style={styles.linkText}>
                Já tem uma conta? <Text style={styles.linkAccent}>login</Text>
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
  topImagesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 20,
  },
  topImage: {
    width: "48%",
    height: 100,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ffffff22",
  },
  formTitle: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  form: {
    width: "100%",
    alignItems: "center",
    gap: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "85%",
    backgroundColor: "#ffffff10",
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
    backgroundColor: "#98E398",
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 16,
    marginTop: 10,
  },
  primaryButtonText: {
    color: "#000",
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
    color: "#98E398",
    fontWeight: "800",
  },
  backButton: {
    backgroundColor: "#027a4d",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "85%",
    marginVertical: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#ffffff55",
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  checkboxChecked: {
    backgroundColor: "#98E398",
    borderColor: "#98E398",
  },
  checkboxTick: {
    color: "#022",
    fontWeight: "700",
  },
  termsText: {
    color: "#98E398",
    fontWeight: "600",
    flex: 1,
  },
});
