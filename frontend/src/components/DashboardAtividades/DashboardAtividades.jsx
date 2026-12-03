
import { useEffect, useState } from "react";
import {
  FaHistory,
  FaCheckCircle,
  FaClock,
  FaSpinner,
} from "react-icons/fa";

import { listarTarefas } from "../../services/tarefaService";
import "./DashboardAtividades.css";

function converterData(data) {
  if (!data) return null;

  const dataSemHora = data.split(" ")[0];
  const [dia, mes, ano] = dataSemHora.split("/");

  return new Date(Number(ano), Number(mes) - 1, Number(dia));
}

function filtrarPorPeriodo(data, periodo) {
  if (!data || periodo === "TODOS") return true;

  const dataRegistro = converterData(data);

  if (!dataRegistro || isNaN(dataRegistro.getTime())) return false;

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  dataRegistro.setHours(0, 0, 0, 0);

  if (periodo === "HOJE") {
    return dataRegistro.getTime() === hoje.getTime();
  }

  const dias = periodo === "7_DIAS" ? 7 : 30;
  const limite = new Date(hoje);
  limite.setDate(limite.getDate() - (dias - 1));

  return dataRegistro >= limite && dataRegistro <= hoje;
}

function formatarData(data) {
  if (!data) return "Data não informada";

  const [dia, mes, ano] = data.split("/");
  return `${dia}/${mes}/${ano}`;
}

function DashboardAtividades({ periodo }) {
  const [atividades, setAtividades] = useState([]);

  useEffect(() => {
    async function carregarAtividades() {
      try {
        const tarefas = await listarTarefas();

        const recentes = [...tarefas]
          .filter((tarefa) => filtrarPorPeriodo(tarefa.dataCriacao, periodo))
          .sort((a, b) => {
            const dataA = new Date(
              a.dataCriacao.replace(" ", "T")
            ).getTime();

            const dataB = new Date(
              b.dataCriacao.replace(" ", "T")
            ).getTime();

            return dataB - dataA;
          })
          .slice(0, 5);

        setAtividades(recentes);
      } catch (error) {
        console.error("Erro ao carregar atividades recentes:", error);
      }
    }

    carregarAtividades();
  }, [periodo]);

  function obterStatus(status) {
    const opcoes = {
      PENDENTE: {
        texto: "Pendente",
        icone: <FaClock />,
        classe: "pendente",
      },
      EM_ANDAMENTO: {
        texto: "Em andamento",
        icone: <FaSpinner />,
        classe: "andamento",
      },
      CONCLUIDA: {
        texto: "Concluída",
        icone: <FaCheckCircle />,
        classe: "concluida",
      },
    };

    return opcoes[status] || {
      texto: status || "Não informado",
      icone: null,
      classe: "",
    };
  }

  return (
    <section className="dashboard-atividades">
      <div className="atividades-header">
        <div>
          <FaHistory />
          <h3>Atividades Recentes</h3>
        </div>
        <span>Últimas 5 tarefas do período selecionado</span>
      </div>

      {atividades.length === 0 ? (
        <p className="atividades-vazio">
          Nenhuma atividade encontrada.
        </p>
      ) : (
        <div className="atividades-lista">
          {atividades.map((tarefa) => {
            const status = obterStatus(tarefa.status);

            return (
              <div className="atividade-item" key={tarefa.id}>
                <div className="atividade-info">
                  <strong>{tarefa.titulo}</strong>
                  <span>Projeto: {tarefa.projetoNome || "Não informado"}</span>
                  <span>
                    Responsável: {tarefa.usuarioResponsavelNome || "Não definido"}
                  </span>
                  <small>
                    Criada em: {formatarData(tarefa.dataCriacao)}
                  </small>
                </div>

                <span className={`atividade-status ${status.classe}`}>
                  {status.icone}
                  {status.texto}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default DashboardAtividades;
