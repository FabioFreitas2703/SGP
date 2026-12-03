import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import { fazerLogout } from "../../services/authService";

import {
  listarTarefas,
  cadastrarTarefa,
  atualizarTarefa,
  excluirTarefa,
} from "../../services/tarefaService";

import { listarProjetos } from "../../services/projetoService";
import { listarUsuarios } from "../../services/usuarioService";

import dashboardBg from "../../assets/imagem/login-bg.png";

import "./Tarefas.css";

// Componente Tarefas
function Tarefas() {
  const navigate = useNavigate();

  const [tarefas, setTarefas] = useState([]);
  const [projetos, setProjetos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [idTarefaEditando, setIdTarefaEditando] = useState(null);

  const [novaTarefa, setNovaTarefa] = useState({
    titulo: "",
    descricao: "",
    dataPrazo: "",
    dataConclusao: "",
    status: "PENDENTE",
    prioridade: "MEDIA",
    projeto: "",
    usuarioResponsavel: "",
  });

  // useEffect para carregar as tarefas e projetos ao montar o componente
  useEffect(() => {
    async function carregarDados() {
      try {
        const [dadosTarefas, dadosProjetos, dadosUsuarios] = await Promise.all([
          listarTarefas(),
          listarProjetos(),
          listarUsuarios(),
        ]);

        setTarefas(dadosTarefas);
        setProjetos(dadosProjetos);
        setUsuarios(dadosUsuarios);
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        setErro("Não foi possível carregar as tarefas.");
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  // Função para lidar com mudanças nos campos do formulário
  function handleChange(event) {
    const { name, value } = event.target;

    setNovaTarefa({
      ...novaTarefa,
      [name]: value,
    });
  }

  // Função para limpar o formulário e resetar os estados

  function limparFormulario() {
    setNovaTarefa({
      titulo: "",
      descricao: "",
      dataPrazo: "",
      dataConclusao: "",
      status: "PENDENTE",
      prioridade: "MEDIA",
      projeto: "",
      usuarioResponsavel: "",
    });

    setIdTarefaEditando(null);
    setErro("");
  }

  // Função para formatar a data no formato "dd/mm/yyyy"
  function formatarData(data) {
    if (!data) return null;

    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
  }

  // Função para lidar com o envio do formulário de tarefa

  async function handleSalvar() {
    if (!novaTarefa.titulo.trim()) {
      setErro("Informe o título da tarefa.");
      return;
    }

    if (!novaTarefa.projeto) {
      setErro("Selecione um projeto.");
      return;
    }
    // Cria o objeto tarefa a ser enviado para a API
    const tarefa = {
      titulo: novaTarefa.titulo.trim(),
      descricao: novaTarefa.descricao,
      dataPrazo: formatarData(novaTarefa.dataPrazo),
      dataConclusao: formatarData(novaTarefa.dataConclusao),
      status: novaTarefa.status,
      prioridade: novaTarefa.prioridade,
      projeto: {
        id: Number(novaTarefa.projeto),
      },
      usuarioResponsavel: novaTarefa.usuarioResponsavel
        ? { id: Number(novaTarefa.usuarioResponsavel) }
        : null,
    };

    try {
      if (idTarefaEditando !== null) {
        const tarefaAtualizada = await atualizarTarefa(
          idTarefaEditando,
          tarefa,
        );

        setTarefas(
          tarefas.map((item) =>
            item.id === idTarefaEditando ? tarefaAtualizada : item,
          ),
        );
      } else {
        const novaTarefaCadastrada = await cadastrarTarefa(tarefa);
        setTarefas([...tarefas, novaTarefaCadastrada]);
      }

      limparFormulario();
      setMostrarFormulario(false);
    } catch (error) {
      console.error("Erro ao salvar tarefa:", error);
      setErro("Não foi possível salvar a tarefa.");
    }
  }

  // Função para lidar com a edição de uma tarefa
  function handleEditar(tarefa) {
    setNovaTarefa({
      titulo: tarefa.titulo || "",
      descricao: tarefa.descricao || "",
      dataPrazo: tarefa.dataPrazo
        ? tarefa.dataPrazo.split("/").reverse().join("-")
        : "",
      dataConclusao: tarefa.dataConclusao
        ? tarefa.dataConclusao.split("/").reverse().join("-")
        : "",
      status: tarefa.status,
      prioridade: tarefa.prioridade,
      projeto: tarefa.projetoId || "",
      usuarioResponsavel: tarefa.usuarioResponsavelId || "",
    });

    setIdTarefaEditando(tarefa.id);
    setMostrarFormulario(true);
    setErro("");
  }
  // Função para lidar com a exclusão de uma tarefa
  async function handleExcluir(id) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir esta tarefa?",
    );

    if (!confirmar) return;

    try {
      await excluirTarefa(id);

      setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
    } catch (error) {
      console.error("Erro ao excluir tarefa:", error);
      setErro("Não foi possível excluir a tarefa.");
    }
  }

  return (
    <div
      className="dashboard tarefas-page"
      style={{ backgroundImage: `url(${dashboardBg})` }}
    >
      <Sidebar />

      <main className="dashboard-content">
        <Header
          titulo="Tarefas"
          usuario="Administrador"
          onLogout={() => {
            fazerLogout();
            navigate("/");
          }}
        />

        <section className="tarefas-container">
          <div className="tarefas-topo">
            <div>
              <h2>Gerenciamento de Tarefas</h2>
              <p>Cadastre, consulte e gerencie as tarefas dos projetos.</p>
            </div>

            <button
              className="btn-nova-tarefa"
              onClick={() => {
                limparFormulario();
                setMostrarFormulario(true);
              }}
            >
              + Nova Tarefa
            </button>
          </div>

          {mostrarFormulario && (
            <div className="tarefas-formulario">
              <h3>
                {idTarefaEditando !== null ? "Editar Tarefa" : "Nova Tarefa"}
              </h3>

              <div className="form-group">
                <label htmlFor="titulo">Título da tarefa</label>

                <input
                  type="text"
                  id="titulo"
                  name="titulo"
                  value={novaTarefa.titulo}
                  onChange={handleChange}
                  placeholder="Digite o título da tarefa"
                  maxLength={100}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="descricao">Descrição</label>

                <textarea
                  id="descricao"
                  name="descricao"
                  value={novaTarefa.descricao}
                  onChange={handleChange}
                  placeholder="Descreva os detalhes da tarefa"
                  rows={4}
                />
              </div>

              <div className="form-group">
                <label htmlFor="dataPrazo">Data de Prazo</label>

                <input
                  type="date"
                  id="dataPrazo"
                  name="dataPrazo"
                  value={novaTarefa.dataPrazo}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="dataConclusao">Data de Conclusão</label>

                <input
                  type="date"
                  id="dataConclusao"
                  name="dataConclusao"
                  value={novaTarefa.dataConclusao}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={novaTarefa.status}
                  onChange={handleChange}
                >
                  <option value="PENDENTE">Pendente</option>
                  <option value="EM_ANDAMENTO">Em Andamento</option>
                  <option value="CONCLUIDA">Concluída</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="prioridade">Prioridade</label>
                <select
                  id="prioridade"
                  name="prioridade"
                  value={novaTarefa.prioridade}
                  onChange={handleChange}
                >
                  <option value="BAIXA">Baixa</option>
                  <option value="MEDIA">Média</option>
                  <option value="ALTA">Alta</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="projeto">Projeto</label>
                <select
                  id="projeto"
                  name="projeto"
                  value={novaTarefa.projeto}
                  onChange={handleChange}
                >
                  <option value="">Selecione um projeto</option>
                  {projetos.map((projeto) => (
                    <option key={projeto.id} value={projeto.id}>
                      {projeto.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="usuarioResponsavel">Usuário Responsável</label>
                <select
                  id="usuarioResponsavel"
                  name="usuarioResponsavel"
                  value={novaTarefa.usuarioResponsavel}
                  onChange={handleChange}
                >
                  <option value="">Selecione um usuário</option>
                  {usuarios.map((usuario) => (
                    <option key={usuario.id} value={usuario.id}>
                      {usuario.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-botoes">
                <button
                  type="button"
                  className="btn-salvar"
                  onClick={handleSalvar}
                >
                  {idTarefaEditando !== null
                    ? "Atualizar Tarefa"
                    : "Salvar Tarefa"}
                </button>

                <button
                  type="button"
                  className="btn-cancelar"
                  onClick={() => {
                    limparFormulario();
                    setMostrarFormulario(false);
                  }}
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {erro && <div className="alerta-erro">{erro}</div>}

          {carregando ? (
            <p>Carregando tarefas...</p>
          ) : (
            <div className="tarefas-lista">
              <table className="tabela-tarefas">
                <thead>
                  <tr>
                    <th>Título</th>
                    <th>Projeto</th>
                    <th>Responsável</th>
                    <th>Prazo</th>
                    <th>Status</th>
                    <th>Prioridade</th>
                    <th>Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {tarefas.map((tarefa) => (
                    <tr key={tarefa.id}>
                      <td>{tarefa.titulo}</td>
                      <td>{tarefa.projetoNome || "Sem projeto"}</td>
                      <td>
                        {tarefa.usuarioResponsavelNome || "Não atribuído"}
                      </td>
                      <td>{tarefa.dataPrazo || "Sem prazo"}</td>
                      <td>{tarefa.status}</td>
                      <td>{tarefa.prioridade}</td>
                      <td className="acoes-tarefa">
                        <button
                          type="button"
                          className="btn-editar"
                          onClick={() => handleEditar(tarefa)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="btn-excluir"
                          onClick={() => handleExcluir(tarefa.id)}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Tarefas;
