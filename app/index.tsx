import { useAuth } from "@/contexts/AuthContext";
import { Redirect } from "expo-router";

export default function Index() {
  const { usuario, isLoading } = useAuth();

  if (isLoading) return null;

  if (usuario) return <Redirect href="/Inicio" />;

  return <Redirect href="/Login" />;
}
