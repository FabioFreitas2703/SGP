import api from './api';

// Lista todas as tarefas
export async function listarTarefas() {
    const resposta = await api.get('/tarefas');
    return resposta.data;
}

// Cadastra uma tarefa
export async function cadastrarTarefa(tarefa) {
    const resposta = await api.post('/tarefas', tarefa);
    return resposta.data;
}

// Atualiza uma tarefa
export async function atualizarTarefa(id, tarefa) {
    const resposta = await api.put(`/tarefas/${id}`, tarefa);
    return resposta.data;
}

// Exclui uma tarefa
export async function excluirTarefa(id) {
    await api.delete(`/tarefas/${id}`);
}