import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { auth } from "../src/services/firebase";

export default function TelaUsuario() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    const usuario = auth.currentUser;

    if (usuario) {
      setEmail(usuario.email);
    }
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Usuário logado</Text>
      <Text style={styles.texto}>E-mail: {email}</Text>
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
  },
});
