export function traduzirErroFirebase(codigo) {
  switch (codigo) {
    case "auth/email-already-in-use":
      return "Esse e-mail já está cadastrado.";
    case "auth/invalid-email":
      return "E-mail inválido.";
    case "auth/weak-password":
      return "A senha deve ter pelo menos 6 caracteres.";
    case "auth/missing-password":
      return "Digite uma senha.";
    case "auth/user-not-found":
      return "Usuário não encontrado.";
    case "auth/wrong-password":
      return "Senha incorreta.";
    case "auth/invalid-credential":
      return "E-mail ou senha incorretos.";
    case "auth/network-request-failed":
      return "Erro de conexão. Verifique a internet.";
    default:
      return "Ocorreu um erro inesperado. Tente novamente.";
  }
}
