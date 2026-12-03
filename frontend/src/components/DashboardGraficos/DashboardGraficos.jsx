import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { listarProjetos } from "../../services/projetoService";
import { listarTarefas } from "../../services/tarefaService";

import "./DashboardGraficos.css";

const CORES_TAREFAS = ["#D69E00", "#EA580C", "#16A34A"];
const CORES_PROJETOS = ["#2563EB", "#7C3AED", "#DC2626"];
function converterData(data) {
  if (!data) return null;

    const dataSemHora = data.split(" ")[0];
    const [dia, mes, ano] = dataSemHora.split("/");
  return new Date(Number(ano), Number(mes) - 1, Number(dia));
}

function filtrarPorPeriodo(data, periodo) {
  if (!data || periodo === "TODOS") return true;

  const dataRegistro = converterData(data);

  if (!dataRegistro) return false;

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
function DashboardGraficos({ periodo }) {
  const [dadosTarefas, setDadosTarefas] = useState([]);
  const [dadosProjetos, setDadosProjetos] = useState([]);

  useEffect(() => {
    async function carregarGraficos() {
      try {
        const [tarefas, projetos] = await Promise.all([
          listarTarefas(),
          listarProjetos(),
        ]);

        const tarefasFiltradas = tarefas.filter((t) =>
          filtrarPorPeriodo(t.dataCriacao, periodo),
        );

        const projetosFiltrados = projetos.filter((p) =>
          filtrarPorPeriodo(p.inicio, periodo),
        );

        setDadosTarefas([
          {
            nome: "Pendentes",
            quantidade: tarefasFiltradas.filter((t) => t.status === "PENDENTE").length,
          },
          {
            nome: "Em andamento",
            quantidade: tarefasFiltradas.filter((t) => t.status === "EM_ANDAMENTO")
              .length,
          },
          {
            nome: "Concluídas",
            quantidade: tarefasFiltradas.filter((t) => t.status === "CONCLUIDA").length,
          },
        ]);

        setDadosProjetos([
          {
            nome: "Ativos",
            quantidade: projetosFiltrados.filter((p) => p.status === "ATIVO").length,
          },
          {
            nome: "Concluídos",
            quantidade: projetosFiltrados.filter((p) => p.status === "CONCLUIDO").length,
          },
          {
            nome: "Cancelados",
            quantidade: projetosFiltrados.filter((p) => p.status === "CANCELADO").length,
          },
        ]);
      } catch (error) {
        console.error("Erro ao carregar gráficos:", error);
      }
    }

    carregarGraficos();
  }, [periodo]);

  function renderizarGrafico(dados, cores) {
    if (dados.every((item) => item.quantidade === 0)) {
      return <p className="grafico-vazio">Nenhum registro encontrado.</p>;
    }

    return (
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={dados}
            dataKey="quantidade"
            nameKey="nome"
            cx="50%"
            cy="45%"
            outerRadius={85}
            innerRadius={48}
            paddingAngle={3}
          >
            {dados.map((item, index) => (
              <Cell key={item.nome} fill={cores[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  return (
    <section className="dashboard-graficos">
      <div className="grafico-card">
        <h3>Distribuição de Tarefas</h3>
        <p>Visão geral das tarefas por situação</p>
        {renderizarGrafico(dadosTarefas, CORES_TAREFAS)}
      </div>

      <div className="grafico-card">
        <h3>Situação dos Projetos</h3>
        <p>Visão geral dos projetos cadastrados</p>
        {renderizarGrafico(dadosProjetos, CORES_PROJETOS)}
      </div>
    </section>
  );
}

export default DashboardGraficos;
