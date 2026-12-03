import { useState } from "react";
import "./Dashboard.css";
import dashboardBg from "../../assets/imagem/login-bg.png";
import { useNavigate } from "react-router-dom";
import { fazerLogout } from "../../services/authService";
import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import DashboardCards from "../../components/DashboardCards/DashboardCards";
import DashboardGraficos from "../../components/DashboardGraficos/DashboardGraficos";
import DashboardPrazos from "../../components/DashboardPrazos/DashboardPrazos";
import DashboardAtividades from "../../components/DashboardAtividades/DashboardAtividades";

function Dashboard() {
  const navigate = useNavigate();
  const [periodo, setPeriodo] = useState("TODOS");

  function handleLogout() {
    fazerLogout();
    navigate("/");
  }

  return (
    <div
      className="dashboard"
      style={{ backgroundImage: `url(${dashboardBg})` }}
    >
      <Sidebar />

      <main className="dashboard-content">
        <Header
          titulo="Painel de Controle"
          usuario="Administrador"
          statusUsuario="ATIVO"
          onLogout={handleLogout}
        />

        <div className="dashboard-filtros">
          <label htmlFor="filtro-periodo">Período de visualização:</label>

          <select
            id="filtro-periodo"
            value={periodo}
            onChange={(e) => setPeriodo(e.target.value)}
          >
            <option value="HOJE">Hoje</option>
            <option value="7_DIAS">Últimos 7 dias</option>
            <option value="30_DIAS">Últimos 30 dias</option>
            <option value="TODOS">Todo o período</option>
          </select>
        </div>

        <DashboardCards periodo={periodo} />
        <DashboardGraficos periodo={periodo} />
        <DashboardPrazos />
        <DashboardAtividades periodo={periodo} />

        <footer className="dashboard-footer">
          <span>
            © {new Date().getFullYear()} SGP - Todos os direitos reservados.
          </span>
          <span>
            Desenvolvido por <strong>Fabio Silva</strong>
          </span>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
