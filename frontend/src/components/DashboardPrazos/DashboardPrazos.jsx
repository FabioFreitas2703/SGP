
import { useEffect, useState } from "react";
import { FaExclamationCircle, FaCalendarAlt } from "react-icons/fa";

import { listarTarefas } from "../../services/tarefaService";

import "./DashboardPrazos.css";

function converterData(data) {
  if (!data) return null;

  const [dia, mes, ano] = data.split("/");
  return new Date(Number(ano), Number(mes) - 1, Number(dia));
}

function formatarData(data) {
  if (!data) return "Sem prazo";
  return data;
}

function DashboardPrazos() {
  const [tarefasAtrasadas, setTarefasAtrasadas] = useState([]);
  const [tarefasProximas, setTarefasProximas] = useState([]);

  useEffect(() => {
    async function carregarTarefas() {
      try {
        const tarefas = await listarTarefas();

        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        const limite = new Date(hoje);
        limite.setDate(limite.getDate() + 7);

        const tarefasValidas = tarefas
          .filter(t => t.status !== "CONCLUIDA" && t.dataPrazo)
          .map(t => ({
            ...t,
            dataConvertida: converterData(t.dataPrazo),
          }))
          .filter(t => t.dataConvertida);

        const atrasadas = tarefasValidas
          .filter(t => t.dataConvertida < hoje)
          .sort((a, b) => a.dataConvertida - b.dataConvertida);

        const proximas = tarefasValidas
          .filter(t =>
            t.dataConvertida >= hoje &&
            t.dataConvertida <= limite
          )
          .sort((a, b) => a.dataConvertida - b.dataConvertida);

        setTarefasAtrasadas(atrasadas);
        setTarefasProximas(proximas);

      } catch (error) {
        console.error("Erro ao carregar acompanhamento de prazos:", error);
      }
    }

    carregarTarefas();
  }, []);

  function renderizarLista(tarefas, mensagemVazia) {
    if (tarefas.length === 0) {
      return <p className="prazo-vazio">{mensagemVazia}</p>;
    }

    return (
      <div className="prazo-lista">
        {tarefas.map(tarefa => (
          <div className="prazo-item" key={tarefa.id}>
            <div className="prazo-item-info">
              <strong>{tarefa.titulo}</strong>

              <span>
                Projeto: {tarefa.projetoNome || "Não informado"}
              </span>

              <span>
                Responsável: {tarefa.usuarioResponsavelNome || "Não definido"}
              </span>
            </div>

            <div className="prazo-item-data">
              <span>{formatarData(tarefa.dataPrazo)}</span>

              <small>
                {tarefa.prioridade || "Sem prioridade"}
              </small>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <section className="dashboard-prazos">

      <div className="prazo-card atrasadas">
        <div className="prazo-card-header">
          <FaExclamationCircle />
          <div>
            <h3>Tarefas atrasadas</h3>
            <span>{tarefasAtrasadas.length} tarefa(s)</span>
          </div>
        </div>

        {renderizarLista(
          tarefasAtrasadas,
          "Nenhuma tarefa atrasada."
        )}
      </div>

      <div className="prazo-card proximas">
        <div className="prazo-card-header">
          <FaCalendarAlt />
          <div>
            <h3>Próximos vencimentos</h3>
            <span>{tarefasProximas.length} tarefa(s)</span>
          </div>
        </div>

        {renderizarLista(
          tarefasProximas,
          "Nenhuma tarefa com vencimento nos próximos 7 dias."
        )}
      </div>

    </section>
  );
}

export default DashboardPrazos;
