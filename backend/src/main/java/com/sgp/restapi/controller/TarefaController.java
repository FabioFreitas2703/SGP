
package com.sgp.restapi.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sgp.restapi.dto.TarefaResponseDTO;
import com.sgp.restapi.model.Tarefa;
import com.sgp.restapi.service.TarefaService;

@RestController
@RequestMapping("/api/tarefas")
public class TarefaController {

    private final TarefaService tarefaService;

    public TarefaController(TarefaService tarefaService) {
        this.tarefaService = tarefaService;
    }

    // Cadastrar tarefa
    @PostMapping
    public ResponseEntity<TarefaResponseDTO> criar(
            @RequestBody Tarefa tarefa) {

        TarefaResponseDTO savedTarefa = tarefaService.salvar(tarefa);

        return ResponseEntity.status(201).body(savedTarefa);
    }

    // Listar todas as tarefas
    @GetMapping
    public List<TarefaResponseDTO> listarTodos() {
        return tarefaService.listarTodos();
    }

    // Buscar tarefa por ID
    @GetMapping("/{id}")
    public ResponseEntity<TarefaResponseDTO> buscarPorId(
            @PathVariable Long id) {

        return tarefaService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Atualizar tarefa
    @PutMapping("/{id}")
    public ResponseEntity<TarefaResponseDTO> atualizar(
            @PathVariable Long id,
            @RequestBody Tarefa dados) {

        TarefaResponseDTO atualizado = tarefaService.atualizar(id, dados);

        return ResponseEntity.ok(atualizado);
    }

    // Excluir tarefa
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {

        boolean deleted = tarefaService.excluir(id);

        if (deleted) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}
