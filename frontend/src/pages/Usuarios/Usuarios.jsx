import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import { fazerLogout } from "../../services/authService";
import dashboardBg from "../../assets/imagem/login-bg.png";

import {
  listarUsuarios,
  cadastrarUsuario,
  atualizarUsuario,
  excluirUsuario,
} from "../../services/usuarioService";

import "./Usuarios.css";

function Usuarios() {
  const navigate = useNavigate();

  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [idUsuarioEditando, setIdUsuarioEditando] = useState(null);

  const [novoUsuario, setNovoUsuario] = useState({
  nome: "",
  email: "",
  senha: "",
  dataNascimento: "",
  status: "ATIVO",
    });

  useEffect(() => {
    async function carregarUsuarios() {
      try {
        const dados = await listarUsuarios();
        setUsuarios(dados);
      } catch (error) {
        console.error("Erro ao carregar usuários:", error);
        setErro("Não foi possível carregar os usuários.");
      } finally {
        setCarregando(false);
      }
    }

    carregarUsuarios();
  }, []);

  async function handleCadastrarUsuario(e) {
    e.preventDefault();

    const usuarioParaEnviar = {
      ...novoUsuario,
      dataNascimento: novoUsuario.dataNascimento.split("-").reverse().join("/"),
      status: novoUsuario.status || "ATIVO",
    };

    try {
      if (idUsuarioEditando) {
        await atualizarUsuario(idUsuarioEditando, usuarioParaEnviar);
        alert("Usuário atualizado com sucesso!");
      } else {
        await cadastrarUsuario(usuarioParaEnviar);
        alert("Usuário cadastrado com sucesso!");
      }

      const dados = await listarUsuarios();
      setUsuarios(dados);

      setNovoUsuario({
        nome: "",
        email: "",
        senha: "",
        dataNascimento: "",
        status: "ATIVO",
      });

      setIdUsuarioEditando(null);
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Erro ao salvar usuário:", error);

      alert(
        error.response?.data?.message || "Não foi possível salvar o usuário.",
      );
    }
  }

  function handleEditarUsuario(usuario) {
    setIdUsuarioEditando(usuario.id);

    setNovoUsuario({
      nome: usuario.nome,
      email: usuario.email,
      senha: "",
      dataNascimento: usuario.dataNascimento
        ? usuario.dataNascimento.split("/").reverse().join("-")
        : "",
      status: usuario.status,
    });

    setMostrarFormulario(true);
  }

  function handleCancelar() {
    setNovoUsuario({
      nome: "",
      email: "",
      senha: "",
      dataNascimento: "",
      status: "ATIVO",
    });

    setIdUsuarioEditando(null);
    setMostrarFormulario(false);
  }

  async function handleExcluirUsuario(id) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir este usuário?",
    );

    if (!confirmar) {
      return;
    }

    try {
      await excluirUsuario(id);

      const dados = await listarUsuarios();
      setUsuarios(dados);

      alert("Usuário excluído com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir usuário:", error);

      alert(
        error.response?.data?.message || "Não foi possível excluir o usuário.",
      );
    }
  }

  function handleLogout() {
    fazerLogout();
    navigate("/");
  }

  return (
    <div
      className="dashboard usuarios-page"
      style={{ backgroundImage: `url(${dashboardBg})` }}
    >
      <Sidebar />

      <main className="dashboard-content">
        <Header
          titulo="Usuários"
          usuario="Administrador"
          statusUsuario="ATIVO"
          onLogout={handleLogout}
        />

        <section className="usuarios-container">
          <div className="usuarios-topo">
            <h3>Lista de Usuários</h3>

            <button
              className="btn btn-primary"
              onClick={() => {
                if (mostrarFormulario) {
                  handleCancelar();
                } else {
                  handleCancelar();
                  setMostrarFormulario(true);
                }
              }}
            >
              {mostrarFormulario ? "Cancelar" : "Novo Usuário"}
            </button>
          </div>

          {carregando && <p>Carregando usuários...</p>}

          {mostrarFormulario && (
            <div className="usuarios-formulario">
              <h4>{idUsuarioEditando ? "Editar Usuário" : "Novo Usuário"}</h4>

              <form onSubmit={handleCadastrarUsuario}>
                <div className="mb-3">
                  <label className="form-label">Nome</label>
                  <input
                    type="text"
                    className="form-control"
                    value={novoUsuario.nome}
                    onChange={(e) =>
                      setNovoUsuario({
                        ...novoUsuario,
                        nome: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">E-mail</label>
                  <input
                    type="email"
                    className="form-control"
                    value={novoUsuario.email}
                    onChange={(e) =>
                      setNovoUsuario({
                        ...novoUsuario,
                        email: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Senha</label>
                  <input
                    type="password"
                    className="form-control"
                    value={novoUsuario.senha}
                    onChange={(e) =>
                      setNovoUsuario({
                        ...novoUsuario,
                        senha: e.target.value,
                      })
                    }
                    required={!idUsuarioEditando}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Data de Nascimento</label>
                  <input
                    type="date"
                    className="form-control"
                    value={novoUsuario.dataNascimento}
                    onChange={(e) =>
                      setNovoUsuario({
                        ...novoUsuario,
                        dataNascimento: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Status</label>

                  <select
                    className="form-select"
                    value={novoUsuario.status || "ATIVO"}
                    onChange={(e) =>
                      setNovoUsuario({
                        ...novoUsuario,
                        status: e.target.value,
                      })
                    }
                  >
                    <option value="ATIVO">Ativo</option>
                    <option value="INATIVO">Inativo</option>
                    <option value="BLOQUEADO">Bloqueado</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-success">
                  {idUsuarioEditando
                    ? "Atualizar Usuário"
                    : "Cadastrar Usuário"}
                </button>
              </form>
            </div>
          )}

          {erro && <div className="alert alert-danger">{erro}</div>}

          {!carregando && !erro && (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>E-mail</th>
                    <th>Data de Nascimento</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {usuarios.length > 0 ? (
                    usuarios.map((usuario) => (
                      <tr key={usuario.id}>
                        <td>{usuario.id}</td>
                        <td>{usuario.nome}</td>
                        <td>{usuario.email}</td>
                        <td>{usuario.dataNascimento}</td>
                        <td>
                          <span
                            className={`status-badge status-${usuario.status?.toLowerCase()}`}
                          >
                            {usuario.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn btn-warning btn-sm"
                            onClick={() => handleEditarUsuario(usuario)}
                          >
                            Editar
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleExcluirUsuario(usuario.id)}
                          >
                            Excluir
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center">
                        Nenhum usuário cadastrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Usuarios;
