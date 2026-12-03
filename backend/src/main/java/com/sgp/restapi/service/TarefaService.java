package com.sgp.restapi.service;

import java.util.List;
import java.util.Optional;

import com.sgp.restapi.model.Projeto;
import com.sgp.restapi.model.Usuario;
import com.sgp.restapi.model.Tarefa;

import com.sgp.restapi.repository.ProjetoRepository;
import com.sgp.restapi.repository.UsuarioRepository;
import com.sgp.restapi.repository.TarefaRepository;
import org.springframework.stereotype.Service;
import jakarta.persistence.EntityNotFoundException;
import java.util.stream.Collectors;
import org.springframework.transaction.annotation.Transactional;
import com.sgp.restapi.dto.TarefaResponseDTO;

@Service
public class TarefaService {

    private final TarefaRepository tarefaRepository;
    private final ProjetoRepository projetoRepository;
    private final UsuarioRepository usuarioRepository;

    public TarefaService(TarefaRepository tarefaRepository,
            ProjetoRepository projetoRepository,
            UsuarioRepository usuarioRepository) {
        this.tarefaRepository = tarefaRepository;
        this.projetoRepository = projetoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional
    public TarefaResponseDTO salvar(Tarefa tarefa) {
        tarefa.setId(null);

        if (tarefa.getProjeto() == null || tarefa.getProjeto().getId() == null) {
            throw new IllegalArgumentException("O Projeto é obrigatório");
        }

        Projeto projeto = projetoRepository.findById(tarefa.getProjeto().getId())
                .orElseThrow(() -> new EntityNotFoundException("Projeto não encontrado"));

        tarefa.setProjeto(projeto);

        if (tarefa.getUsuarioResponsavel() != null) {
            Usuario usuario = usuarioRepository.findById(
                    tarefa.getUsuarioResponsavel().getId())
                    .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado"));

            tarefa.setUsuarioResponsavel(usuario);
        }

        Tarefa tarefaSalva = tarefaRepository.save(tarefa);

        return converterParaDTO(tarefaSalva);
    }

    @Transactional(readOnly = true)
    public List<TarefaResponseDTO> listarTodos() {
        return tarefaRepository.findAll()
                .stream()
                .map(this::converterParaDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Optional<TarefaResponseDTO> buscarPorId(Long id) {
        return tarefaRepository.findById(id)
                .map(this::converterParaDTO);
    }

    private TarefaResponseDTO converterParaDTO(Tarefa tarefa) {

        Long projetoId = tarefa.getProjeto() != null
                ? tarefa.getProjeto().getId()
                : null;

        String projetoNome = tarefa.getProjeto() != null
                ? tarefa.getProjeto().getNome()
                : null;

        Long usuarioId = tarefa.getUsuarioResponsavel() != null
                ? tarefa.getUsuarioResponsavel().getId()
                : null;

        String usuarioNome = tarefa.getUsuarioResponsavel() != null
                ? tarefa.getUsuarioResponsavel().getNome()
                : null;

        return new TarefaResponseDTO(
                tarefa.getId(),
                tarefa.getTitulo(),
                tarefa.getDescricao(),
                tarefa.getDataCriacao(),
                tarefa.getDataPrazo(),
                tarefa.getDataConclusao(),
                tarefa.getStatus(),
                tarefa.getPrioridade(),
                projetoId,
                projetoNome,
                usuarioId,
                usuarioNome);
    }

    @Transactional
public TarefaResponseDTO atualizar(Long id, Tarefa dados) {

    Tarefa tarefa = tarefaRepository.findById(id)
            .orElseThrow(() -> new EntityNotFoundException(
                    "Tarefa não encontrada com o ID: " + id));

    if (dados.getProjeto() == null || dados.getProjeto().getId() == null) {
        throw new IllegalArgumentException("O projeto é obrigatório");
    }

    Projeto projeto = projetoRepository.findById(dados.getProjeto().getId())
            .orElseThrow(() -> new EntityNotFoundException("Projeto não encontrado"));

    tarefa.setProjeto(projeto);

    if (dados.getUsuarioResponsavel() != null) {
        Usuario usuario = usuarioRepository.findById(
                dados.getUsuarioResponsavel().getId())
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado"));

        tarefa.setUsuarioResponsavel(usuario);
    } else {
        tarefa.setUsuarioResponsavel(null);
    }

    tarefa.setTitulo(dados.getTitulo());
    tarefa.setDescricao(dados.getDescricao());
    tarefa.setDataPrazo(dados.getDataPrazo());
    tarefa.setDataConclusao(dados.getDataConclusao());
    tarefa.setStatus(dados.getStatus());
    tarefa.setPrioridade(dados.getPrioridade());

    Tarefa tarefaAtualizada = tarefaRepository.save(tarefa);

    return converterParaDTO(tarefaAtualizada);
}

    public boolean excluir(Long id) {
        return tarefaRepository.findById(id)
                .map(tarefa -> {
                    tarefaRepository.delete(tarefa);
                    return true;
                })
                .orElse(false);
    }

}
