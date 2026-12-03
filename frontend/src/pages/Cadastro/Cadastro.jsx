import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Form,
  Button,
  Card,
  Container,
  Row,
  Col,
  Alert,
} from "react-bootstrap";

import { registrarUsuario } from "../../services/usuarioService";
import loginBg from "../../assets/imagem/login-bg.png";

import "./Cadastro.css";
import { FaArrowLeft } from "react-icons/fa";

function Cadastro() {
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState({
    nome: "",
    email: "",
    senha: "",
    dataNascimento: "",
  });

  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [carregando, setCarregando] = useState(false);

  function atualizarCampo(e) {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value,
    });
  }

  async function handleCadastro(e) {
    e.preventDefault();

    setErro("");
    setSucesso("");

    if (usuario.senha !== confirmarSenha) {
      setErro("As senhas não são iguais.");
      return;
    }

    if (usuario.senha.length < 8) {
      setErro("A senha deve ter no mínimo 8 caracteres.");
      return;
    }

    setCarregando(true);

    try {
      const usuarioParaEnviar = {
        ...usuario,
        dataNascimento: usuario.dataNascimento.split("-").reverse().join("/"),
      };

      await registrarUsuario(usuarioParaEnviar);

      setSucesso("Conta criada com sucesso! Você já pode entrar.");

      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      setErro(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Não foi possível criar sua conta.",
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <Container
      fluid
      className="cadastro-page"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <Row className="w-100 justify-content-center align-items-center">
        <Col xs={11} sm={8} md={6} lg={5}>
          <Card className="cadastro-card">
            <Card.Body>
              <Button
                variant="link"
                className="voltar-login"
                onClick={() => navigate("/")}
                title="Voltar para o login"
              >
                <FaArrowLeft />
              </Button>

              <h2 className="text-center">SGP</h2>

              <p className="text-center">
                Sistema de Gerenciamento de Projetos
              </p>

              <h5 className="mb-4">Criar conta</h5>

              {erro && <Alert variant="danger">{erro}</Alert>}
              {sucesso && <Alert variant="success">{sucesso}</Alert>}

              <Form onSubmit={handleCadastro}>
                <Form.Group className="mb-3">
                  <Form.Label>Nome</Form.Label>
                  <Form.Control
                    name="nome"
                    type="text"
                    placeholder="Digite seu nome"
                    value={usuario.nome}
                    onChange={atualizarCampo}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>E-mail</Form.Label>
                  <Form.Control
                    name="email"
                    type="email"
                    placeholder="Digite seu e-mail"
                    value={usuario.email}
                    onChange={atualizarCampo}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Senha</Form.Label>
                  <Form.Control
                    name="senha"
                    type="password"
                    placeholder="Mínimo de 8 caracteres"
                    value={usuario.senha}
                    onChange={atualizarCampo}
                    minLength={6}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Confirmar senha</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Digite novamente sua senha"
                    value={confirmarSenha}
                    onChange={(e) => setConfirmarSenha(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Data de nascimento</Form.Label>
                  <Form.Control
                    name="dataNascimento"
                    type="date"
                    value={usuario.dataNascimento}
                    onChange={atualizarCampo}
                    required
                  />
                </Form.Group>

                <Button type="submit" className="w-100" disabled={carregando}>
                  {carregando ? "Cadastrando..." : "Criar conta"}
                </Button>

                <div className="text-center mt-3">
                  Já tem uma conta?{" "}
                  <Button
                    variant="link"
                    type="button"
                    onClick={() => navigate("/")}
                  >
                    Fazer login
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Cadastro;
