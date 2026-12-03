import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import { fazerLogout } from "../../services/authService";
import dashboardBg from "../../assets/imagem/login-bg.png";
import {
  listarProjetos,
  cadastrarProjeto,
  atualizarProjeto,
  excluirProjeto,
} from "../../services/projetoService";

import "./Projetos.css";

function Projetos() {
  const navigate = useNavigate();

  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [idProjetoEditando, setIdProjetoEditando] = useState(null);

  const [novoProjeto, setNovoProjeto] = useState({
    nome: "",
    inicio: "",
    conclusao: "",
    status: "ATIVO",
  });

  function formatarData(data) {
    if (!data) return null;

    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
  }

  useEffect(() => {
    async function carregarProjetos() {
      try {
        const dados = await listarProjetos();
        setProjetos(dados);
      } catch (error) {
        console.error("Erro ao carregar projetos:", error);
        setErro("Não foi possível carregar os projetos.");
      } finally {
        setCarregando(false);
      }
    }

    carregarProjetos();
  }, []);

  function handleLogout() {
    fazerLogout();
    navigate("/");
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setNovoProjeto({
      ...novoProjeto,
      [name]: value,
    });
  }

  function limparFormulario() {
    setNovoProjeto({
      nome: "",
      inicio: "",
      conclusao: "",
      status: "ATIVO",
    });

    setIdProjetoEditando(null);
    setErro("");
  }

  function handleEditar(projeto) {
    setIdProjetoEditando(projeto.id);

    setNovoProjeto({
      nome: projeto.nome,
      inicio: projeto.inicio
        ? projeto.inicio.split("/").reverse().join("-")
        : "",
      conclusao: projeto.conclusao
        ? projeto.conclusao.split("/").reverse().join("-")
        : "",
      status: projeto.status,
    });

    setMostrarFormulario(true);
    setErro("");
  }
  async function handleSalvar() {
    if (!novoProjeto.nome.trim() || !novoProjeto.inicio) {
      setErro("Preencha o nome e a data de início do projeto.");
      return;
    }

    try {
      setErro("");

      const projeto = {
        ...novoProjeto,
        inicio: formatarData(novoProjeto.inicio),
        conclusao: formatarData(novoProjeto.conclusao),
      };

      if (idProjetoEditando !== null) {
        // Atualiza projeto existente

        const projetoAtualizado = await atualizarProjeto(
          idProjetoEditando,
          projeto,
        );

        setProjetos(
          projetos.map((item) =>
            item.id === idProjetoEditando ? projetoAtualizado : item,
          ),
        );
      } else {
        // Cadastra novo projeto
        const projetoSalvo = await cadastrarProjeto(projeto);

        setProjetos([...projetos, projetoSalvo]);
      }

      // Limpa o formulário
      limparFormulario();
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Erro ao salvar projeto:", error);
      setErro("Não foi possível salvar o projeto.");
    }
  }

  async function handleExcluir(id) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir este projeto?",
    );

    if (!confirmar) {
      return;
    }

    try {
      setErro("");

      await excluirProjeto(id);

      setProjetos((projetosAtuais) =>
        projetosAtuais.filter((projeto) => projeto.id !== id),
      );
    } catch (error) {
      console.error("Erro ao excluir projeto:", error);

      const mensagem = error.response?.data;

      setErro(
        typeof mensagem === "string" && mensagem.trim()
          ? mensagem
          : "Não foi possível excluir o projeto.",
      );
    }
  }

  return (
    <div
      className="dashboard projetos-page"
      style={{ backgroundImage: `url(${dashboardBg})` }}
    >
      <Sidebar />

      <main className="dashboard-content">
        <Header
          titulo="Projetos"
          usuario="Administrador"
          onLogout={handleLogout}
        />

        <section className="projetos-container">
          <div className="projetos-topo">
            <h3>Lista de Projetos</h3>

            <button
              className="btn btn-primary"
              onClick={() => {
                if (mostrarFormulario) {
                  setMostrarFormulario(false);
                  limparFormulario();
                } else {
                  limparFormulario();
                  setMostrarFormulario(true);
                }
              }}
            >
              {mostrarFormulario ? "Cancelar" : "Novo Projeto"}
            </button>
          </div>

          {mostrarFormulario && (
            <div className="projeto-formulario">
              <h4>
                {idProjetoEditando !== null ? "Editar Projeto" : "Novo Projeto"}
              </h4>

              <div className="mb-3">
                <label className="form-label">Nome do Projeto</label>
                <input
                  type="text"
                  className="form-control"
                  name="nome"
                  value={novoProjeto.nome}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Data de Início</label>
                <input
                  type="date"
                  className="form-control"
                  name="inicio"
                  value={novoProjeto.inicio}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Data de Conclusão</label>
                <input
                  type="date"
                  className="form-control"
                  name="conclusao"
                  value={novoProjeto.conclusao}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Status</label>

                <select
                  className="form-select"
                  name="status"
                  value={novoProjeto.status}
                  onChange={handleChange}
                >
                  <option value="ATIVO">Ativo</option>
                  <option value="CONCLUIDO">Concluído</option>
                  <option value="CANCELADO">Cancelado</option>
                </select>
              </div>
              <div className="d-flex gap-2">
                <button className="btn btn-success" onClick={handleSalvar}>
                  {idProjetoEditando !== null
                    ? "Atualizar Projeto"
                    : "Salvar Projeto"}
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setMostrarFormulario(false);
                    limparFormulario();
                  }}
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {carregando && <p>Carregando projetos...</p>}

          {erro && <div className="alert alert-danger">{erro}</div>}

          {!carregando && !erro && (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Início</th>
                    <th>Conclusão</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {projetos.length > 0 ? (
                    projetos.map((projeto) => (
                      <tr key={projeto.id}>
                        <td>{projeto.id}</td>
                        <td>{projeto.nome}</td>
                        <td>{projeto.inicio}</td>
                        <td>{projeto.conclusao}</td>
                        <td>{projeto.status}</td>
                        <td>
                          <button
                            className="btn btn-warning btn-sm"
                            onClick={() => handleEditar(projeto)}
                          >
                            Editar
                          </button>

                          <button
                            className="btn btn-danger btn-sm excluir-button"
                            onClick={() => handleExcluir(projeto.id)}
                          >
                            Excluir
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center">
                        Nenhum projeto cadastrado.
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

export default Projetos;
