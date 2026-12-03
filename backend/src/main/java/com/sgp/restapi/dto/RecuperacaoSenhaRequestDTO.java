package com.sgp.restapi.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class RecuperacaoSenhaRequestDTO {

    @NotBlank(message = "O e-mail é obrigatorio")
    @Email(message = "Informe um e-mail valido")
    private  String email;

    public String getEmail(){
        return email;
    }

    public void setEmail(String email){
        this.email = email;
    }
    
}
