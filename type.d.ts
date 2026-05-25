import { MaterialIcons } from "@expo/vector-icons";
import { Href } from "expo-router";

type Card = {
  nome: string;
  icone: keyof typeof MaterialIcons.glyphMap;
  rota: Href;
}

type Pergunta = {
  pergunta: string;
  opcoes:string[];
}

type Resposta = {
  pergunta: string;
  resposta: string;
}

type CalculoIMCProps = {
  onDone: (resultadoIMC: ResultadoIMC) => void;
}

type ResultadoIMC = {
  imc: number;
  classificacao: string;
  peso: number;
  altura: number;
}

type UsuarioPerfil = {
  id: number;
  nome: string;
  email: string;
}

type PutUsuarioParams = {
  id: number;
  token: string;
  body: { 
    nome: string,
    email: string,
    senha: string
  }
}

type NovoUsuarioParams = {
  nome: string;
  email: string;
  senha: string;
}

type ApiLoginParams = {
  email: string;
  senha: string;
}

type SecaoProps = {
  title: string;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  children: ReactNode;
}

type Receita = {
  id: number;
  nome: string;
  tempoPreparo: number;
  valorCalorico: number;
};

type ReceitaDetail = {
  id: number;
  nome: string;
  descricao: string;
  modoPreparo: string;
  tempoPreparo: number;
  valorCalorico: number;
  proteinaTotal: number;
  carboTotal: number;
  gorduraTotal: number;
  indiceGlicemico: string;
};