package com.sgp.restapi.service;

import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import com.sgp.restapi.model.Usuario;
import com.sgp.restapi.repository.UsuarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.sgp.restapi.enums.EnumPerfilUsuario;
import com.sgp.restapi.enums.EnumStatusUsuario;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    private final PasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;

    }

    public Usuario salvar(Usuario usuario) {
        usuario.setId(null);
        if (usuarioRepository.existsByEmail(usuario.getEmail())) {
            throw new EmailJaCadastradoException("Email já cadastrado");
        }

        if (usuario.getSenha() == null || usuario.getSenha().isBlank()) {
            throw new IllegalArgumentException("Senha não pode ser nula ou vazia");
        }

        // Novos usuários nunca podem ser cadastrados como ADMIN
        usuario.setPerfil(EnumPerfilUsuario.USUARIO);
        usuario.setSenha(passwordEncoder.encode(usuario.getSenha()));
        return usuarioRepository.save(usuario);
    }

    

    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    public Optional<Usuario> buscarPorId(Long id) {
        return usuarioRepository.findById(id);
    }

    public Optional<Usuario> buscarPorEmail(String email) {
        return usuarioRepository.findByEmail(email);
    }

    public Usuario atualizar(Long id, Usuario dados) {
        return usuarioRepository.findById(id)
                .map(usuario -> {

                    boolean administradorPadrao = usuario.getEmail().equalsIgnoreCase("admin@sgp.com");

                    if (administradorPadrao) {

                        // Impede alteração do e-mail do administrador padrão
                        if (!usuario.getEmail().equalsIgnoreCase(dados.getEmail())) {
                            throw new IllegalArgumentException(
                                    "Não é permitido alterar o e-mail do administrador padrão");
                        }

                        // Garante que continue sendo administrador e ativo
                        usuario.setPerfil(EnumPerfilUsuario.ADMIN);
                        usuario.setStatus(EnumStatusUsuario.ATIVO);

                    } else {

                        if (!usuario.getEmail().equals(dados.getEmail())
                                && usuarioRepository.existsByEmail(dados.getEmail())) {
                            throw new EmailJaCadastradoException("Email já cadastrado");
                        }

                        if (dados.getStatus() != null) {
                            usuario.setStatus(dados.getStatus());
                        }
                    }

                    usuario.setNome(dados.getNome());

                    if (!administradorPadrao) {
                        usuario.setEmail(dados.getEmail());
                    }

                    if (dados.getSenha() != null && !dados.getSenha().isBlank()) {
                        usuario.setSenha(passwordEncoder.encode(dados.getSenha()));
                    }

                    usuario.setDataNascimento(dados.getDataNascimento());

                    return usuarioRepository.save(usuario);
                })
                .orElse(null);
    }

    public boolean excluir(Long id) {
        return usuarioRepository.findById(id)
                .map(usuario -> {

                    if (usuario.getEmail().equalsIgnoreCase("admin@sgp.com")) {
                        throw new IllegalArgumentException(
                                "O administrador padrão não pode ser excluído");
                    }

                    usuarioRepository.delete(usuario);
                    return true;
                })
                .orElse(false);
    }
}
