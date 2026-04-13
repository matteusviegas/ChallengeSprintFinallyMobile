import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { auth } from "../src/services/firebase";

export default function TelaUsuario() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    const usuario = auth.currentUser;

    if (usuario) {
      setEmail(usuario.email || "");
    }
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert("Sucesso", "Logout realizado!");
      router.replace("/TelaLogin");
    } catch (error) {
      Alert.alert("Erro", "Erro ao sair.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Usuário logado</Text>
      <Text style={styles.texto}>E-mail: {email}</Text>

      <Pressable style={styles.botao} onPress={handleLogout}>
        <Text style={styles.botaoTexto}>Sair</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  titulo: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },
  texto: {
    color: "#98E398",
    fontSize: 16,
    marginBottom: 20,
  },
  botao: {
    backgroundColor: "#00C06B",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  botaoTexto: {
    color: "#fff",
    fontWeight: "700",
  },
});
