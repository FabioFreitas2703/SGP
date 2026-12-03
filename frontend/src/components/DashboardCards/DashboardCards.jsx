
import { useEffect, useState } from "react";
import {
  FaExclamationTriangle,
  FaCalendarAlt,
  FaFolderOpen,
  FaCheckCircle,
  FaUsers,
} from "react-icons/fa";

import { listarProjetos } from "../../services/projetoService";
import { listarTarefas } from "../../services/tarefaService";
import { listarUsuarios } from "../../services/usuarioService";

import "./DashboardCards.css";

function converterData(data) {
  if (!data) return null;

  const dataSemHora = data.split(" ")[0];
  const [dia, mes, ano] = dataSemHora.split("/");

  if (!dia || !mes || !ano) return null;

  const dataConvertida = new Date(
    Number(ano),
    Number(mes) - 1,
    Number(dia)
  );

  return isNaN(dataConvertida.getTime()) ? null : dataConvertida;
}

function DashboardCards() {
  const [indicadores, setIndicadores] = useState({
    tarefasAtrasadas: 0,
    tarefasVencendo: 0,
    projetosAtivos: 0,
    tarefasConcluidas: 0,
    usuariosAtivos: 0,
  });

  useEffect(() => {
    async function carregarDados() {
      try {
        const [projetos, tarefas, usuarios] = await Promise.all([
          listarProjetos(),
          listarTarefas(),
          listarUsuarios(),
        ]);

        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        const limite = new Date(hoje);
        limite.setDate(limite.getDate() + 7);

        const tarefasAtrasadas = tarefas.filter((t) => {
          const prazo = converterData(t.dataPrazo);

          return prazo &&
            prazo < hoje &&
            t.status !== "CONCLUIDA";
        }).length;

        const tarefasVencendo = tarefas.filter((t) => {
          const prazo = converterData(t.dataPrazo);

          return prazo &&
            prazo >= hoje &&
            prazo <= limite &&
            t.status !== "CONCLUIDA";
        }).length;

        setIndicadores({
          tarefasAtrasadas,
          tarefasVencendo,
          projetosAtivos: projetos.filter(
            (p) => p.status === "ATIVO"
          ).length,
          tarefasConcluidas: tarefas.filter(
            (t) => t.status === "CONCLUIDA"
          ).length,
          usuariosAtivos: usuarios.filter(
            (u) => u.status === "ATIVO"
          ).length,
        });
      } catch (error) {
        console.error("Erro ao carregar indicadores:", error);
      }
    }

    carregarDados();
  }, []);

  const cards = [
    {
      titulo: "Tarefas atrasadas",
      quantidade: indicadores.tarefasAtrasadas,
      descricao: "Prazo vencido e não concluídas",
      icone: <FaExclamationTriangle />,
      cor: "vermelho",
    },
    {
      titulo: "Vencem em 7 dias",
      quantidade: indicadores.tarefasVencendo,
      descricao: "Tarefas próximas do prazo",
      icone: <FaCalendarAlt />,
      cor: "amarelo",
    },
    {
      titulo: "Projetos ativos",
      quantidade: indicadores.projetosAtivos,
      descricao: "Projetos em execução",
      icone: <FaFolderOpen />,
      cor: "azul",
    },
    {
      titulo: "Tarefas concluídas",
      quantidade: indicadores.tarefasConcluidas,
      descricao: "Tarefas finalizadas",
      icone: <FaCheckCircle />,
      cor: "verde",
    },
    {
      titulo: "Usuários ativos",
      quantidade: indicadores.usuariosAtivos,
      descricao: "Usuários com acesso ativo",
      icone: <FaUsers />,
      cor: "roxo",
    },
  ];

  return (
    <section className="dashboard-cards">
      {cards.map((item) => (
        <div className="dashboard-card" key={item.titulo}>
          <div className="dashboard-card-top">
            <div className="dashboard-card-info">
              <span>{item.titulo}</span>
              <h3>{item.quantidade}</h3>
            </div>

            <div className={`dashboard-card-icon ${item.cor}`}>
              {item.icone}
            </div>
          </div>

          <p className="dashboard-card-description">
            {item.descricao}
          </p>
        </div>
      ))}
    </section>
  );
}

export default DashboardCards;
