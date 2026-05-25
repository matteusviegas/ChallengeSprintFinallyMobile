import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";

type Usuario = {
  email: string;
};

type AuthContextType = {
  usuario: Usuario | null;
  token: string | null;
  login: (usuario: Usuario, token: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function carregarUsuario() {
      const usuarioSalvo = await AsyncStorage.getItem("@usuario");
      const tokenSalvo = await AsyncStorage.getItem("@token");

      if (usuarioSalvo && tokenSalvo) {
        setUsuario(JSON.parse(usuarioSalvo));
        setToken(tokenSalvo);
      }

      setIsLoading(false);
    }

    carregarUsuario();
  }, []);

  async function login(usuario: Usuario, token: string) {
    setUsuario(usuario);
    setToken(token);

    await AsyncStorage.setItem("@usuario", JSON.stringify(usuario));
    await AsyncStorage.setItem("@token", token);
  }

  async function logout() {
    setUsuario(null);
    setToken(null);

    await AsyncStorage.removeItem("@usuario");
    await AsyncStorage.removeItem("@token");
  }

  return (
    <AuthContext.Provider value={{ usuario, token, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }

  return context;
}
