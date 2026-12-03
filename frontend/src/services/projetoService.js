import api from './api';

// Lista os projetos
export async function listarProjetos() {
    const resposta = await api.get('/projetos');
    return resposta.data;
}

// Cadastra um novo projeto
export async function cadastrarProjeto(projeto) {
    const resposta = await api.post('/projetos', projeto);
    return resposta.data;
}

// Atualiza um projeto
export async function atualizarProjeto(id, projeto) {
    const resposta = await api.put(`/projetos/${id}`, projeto);
    return resposta.data;
}

// Exclui um projeto
export async function excluirProjeto(id) {
    await api.delete(`/projetos/${id}`);
}