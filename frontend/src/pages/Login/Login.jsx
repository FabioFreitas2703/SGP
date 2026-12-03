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

import { fazerLogin } from "../../services/authService";
import loginBg from "../../assets/imagem/login-bg.png";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();

    setErro("");
    setCarregando(true);

    try {
      const dados = await fazerLogin(email, senha);

      console.log("Login realizado com sucesso!");
      console.log("Usuário:", dados.nome);

      navigate("/dashboard");
    } catch (error) {
      if (error.response) {
        setErro(error.response.data.message || "Email ou senha inválidos.");
      } else {
        setErro("Não foi possível conectar ao servidor.");
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <Container
      fluid
      className="login-page"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <Row className="w-100 justify-content-center align-items-center">
        <Col xs={11} sm={8} md={6} lg={4}>
          <Card className="login-card">
            <Card.Body>
              <h2 className="text-center login-title">SGP</h2>

              <p className="text-center login-subtitle">
                Sistema de Gerenciamento de Projetos
              </p>

              <h5 className="login-heading">Acesse sua conta</h5>

              {erro && <Alert variant="danger">{erro}</Alert>}

              <Form onSubmit={handleLogin}autoComplete="off">
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>

                  <Form.Control
                    type="email"
                    autoComplete="off"
                    placeholder="Digite seu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Senha</Form.Label>

                  <Form.Control
                    type="password"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                  />
                </Form.Group>
                <div className="esqueceu-senha">
                  <Button
                    variant="link"
                    type="button"
                    className="p-0"
                    onClick={() => navigate("/cadastro?modo=senha")}
                  >
                    Esqueceu sua senha?
                  </Button>
                </div>

                <Button
                  type="submit"
                  className="w-100 login-button"
                  disabled={carregando}
                >
                  {carregando ? "Entrando..." : "Entrar"}
                </Button>

                <div className="cadastro-link">
                  <span>Não tem uma conta?</span>

                  <Button
                    className="cadastro-button"
                    variant="link"
                    type="button"
                    onClick={() => navigate("/cadastro")}
                  >
                    Cadastre-se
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

export default Login;
