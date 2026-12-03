
import api from './api';

// Listar usuários
export async function listarUsuarios() {
    const resposta = await api.get('/usuarios');
    return resposta.data;
}

// Buscar usuário por ID
export async function buscarUsuarioPorId(id) {
    const resposta = await api.get(`/usuarios/${id}`);
    return resposta.data;
}

// Cadastrar usuário
export async function cadastrarUsuario(usuario) {
    const resposta = await api.post('/usuarios', usuario);
    return resposta.data;
}

// Atualizar usuário
export async function atualizarUsuario(id, usuario) {
    const resposta = await api.put(`/usuarios/${id}`, usuario);
    return resposta.data;
}

// Excluir usuário
export async function excluirUsuario(id) {
    const resposta = await api.delete(`/usuarios/${id}`);
    return resposta.data;
}


// Cadastro público de usuário
export async function registrarUsuario(usuario) {
    const resposta = await api.post('/auth/registro', usuario);
    return resposta.data;
}
