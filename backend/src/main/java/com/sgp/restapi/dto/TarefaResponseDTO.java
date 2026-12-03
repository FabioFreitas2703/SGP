
package com.sgp.restapi.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.sgp.restapi.enums.EnumStatusTarefa;
import com.sgp.restapi.enums.EnumPrioridade;

import com.fasterxml.jackson.annotation.JsonFormat;

public record TarefaResponseDTO(

    Long id,
    String titulo,
    String descricao,

    @JsonFormat(pattern = "dd/MM/yyyy HH:mm:ss")
    LocalDateTime dataCriacao,

    @JsonFormat(pattern = "dd/MM/yyyy")
    LocalDate dataPrazo,

    @JsonFormat(pattern = "dd/MM/yyyy")
    LocalDate dataConclusao,

    EnumStatusTarefa status,
    EnumPrioridade prioridade,

    Long projetoId,
    String projetoNome,

    Long usuarioResponsavelId,
    String usuarioResponsavelNome

) {}
