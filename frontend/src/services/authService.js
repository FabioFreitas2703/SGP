
import api from './api';

// Realiza o login
export async function fazerLogin(email, senha) {
    const resposta = await api.post('/auth/login', {
        email,
        senha
    });

    const dados = resposta.data;

    localStorage.setItem('token', dados.token);

    localStorage.setItem('usuario', JSON.stringify({
    id: dados.id,
    nome: dados.nome,
    email: dados.email,
    status: dados.status,
    perfil: dados.perfil
    }));

    return dados;
}

// Encerra a sessão
export function fazerLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
}

// Recupera os dados do usuário logado
export function obterUsuario() {
    const usuario = localStorage.getItem('usuario');

    return usuario ? JSON.parse(usuario) : null;
}
