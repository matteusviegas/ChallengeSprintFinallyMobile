import { ApiLoginParams, NovoUsuarioParams, PutUsuarioParams, Receita, ReceitaDetail } from "@/type";

const API_URL = "https://appservice-nutricode3-dacrb3byhuhcfkes.brazilsouth-01.azurewebsites.net";

export const novoUsuario = async (body: NovoUsuarioParams) => {
  const response = await fetch(`${API_URL}/api/usuarios`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  let data;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    let mensagem = 'Erro ao realizar cadastro.';

    if (response.status === 400) {
      mensagem = 'Esse e-mail já está cadastrado.';
    } 

    if (response.status === 422) {
      if (data?.fields?.email) {
        mensagem = data.message || "E-mail inválido.";
      }

      if (data?.fields?.senha) {
        mensagem =
          data.message ||
          "A senha deve ter pelo menos 6 caracteres.";
      }
    }

    if (response.status >= 500) {
      mensagem = "Erro interno do servidor.";
    }

    throw new Error(mensagem);
  }
}

export const apiLogin = async (body: ApiLoginParams) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  let data;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('E-mail ou senha inválidos.');
    }

    if (response.status >= 500) {
      throw new Error('Ocorreu um erro interno no servidor.');
    }

    console.log(response);
    console.log(data);
    throw new Error('Erro interno do servidor.');
  }

  return data;
}

export const getMe = async (token: string) => {
  const response = await fetch(`${API_URL}/api/usuarios/me`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  let data;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status === 403) {
      throw new Error('Você precisa fazer login novamente.');
    }

    console.log(response);
    console.log(data);
    throw new Error('Erro interno do servidor.');
  }
  
  return data;
}

export const atualizaUsuario = async ({id, token, body}: PutUsuarioParams) => {
  const response = await fetch(`${API_URL}/api/usuarios/${id}`, {
    method: 'PUT',
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  let data;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    let mensagem = 'Erro ao realizar atualização.';

    if (response.status === 400) {
      mensagem = 'Esse e-mail já está cadastrado.';
    } 

    if (response.status === 401) {
      mensagem = 'Senha incorreta.';
    } 

    if (response.status === 422) {
      if (data?.fields?.email) {
        mensagem = data.message || "E-mail inválido.";
      }

      if (data?.fields?.senha) {
        mensagem =
          data.message ||
          "A senha deve ter pelo menos 6 caracteres.";
      }
    }

    if (response.status >= 500) {
      mensagem = "Erro interno do servidor.";
    }

    throw new Error(mensagem);
  }

  return data;
}

export const deletarUsuario = async (token: string, id: number) => {
  await fetch(`${API_URL}/api/usuarios/${id}`, {
    method: 'DELETE',
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    }
  });
}

export const listarReceitas = async (): Promise<Receita[]> => {
  const response = await fetch(`${API_URL}/api/receitas`);
  return response.json();
};

export const carregaReceita = async (id: string): Promise<ReceitaDetail> => {
  const response = await fetch(`${API_URL}/api/receitas/${id}`);
  await new Promise((resolve) => setTimeout(resolve, 2000))
  return response.json();
};

