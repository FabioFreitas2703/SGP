package com.sgp.restapi.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.sgp.restapi.enums.EnumStatusUsuario;
import jakarta.validation.constraints.Pattern;

public class UsuarioRequestDTO {
    @NotBlank(message = "O nome é obrigatório")
    @Size(max = 100, message = "O nome deve ter no máximo 100 caracteres")
    private String nome;

    @Email(message = "O email deve ser válido")
    @NotBlank(message = "O email é obrigatório")
    @Size(max = 150, message = "O email deve ter no máximo 150 caracteres")
    private String email;

    @Pattern(regexp = "^$|^.{8,}$", message = "A senha deve ter no mínimo 8 caracteres")
    private String senha;

    @PastOrPresent(message = "A data de nascimento não pode ser futura")
    @JsonFormat(pattern = "dd/MM/yyyy")
    private LocalDate dataNascimento;
    private EnumStatusUsuario status = EnumStatusUsuario.ATIVO;

    public UsuarioRequestDTO() {
    }

    public UsuarioRequestDTO(String nome, String email, String senha, LocalDate dataNascimento) {
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.dataNascimento = dataNascimento;
    }
// EU VOU USAR AGORAAAA
    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getSenha() {
        return senha;
    }

    public void setSenha(String senha) {
        this.senha = senha;
    }

    public LocalDate getDataNascimento() {
        return dataNascimento;
    }

    public void setDataNascimento(LocalDate dataNascimento) {
        this.dataNascimento = dataNascimento;
    }

    public EnumStatusUsuario getStatus() {
        return status;
    }

    public void setStatus(EnumStatusUsuario status) {
        this.status = status;
    }
}
