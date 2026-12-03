
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import PrivateRoute from './routes/PrivateRoute';
import Projetos from './pages/Projetos/Projetos';
import Tarefas from "./pages/Tarefas/Tarefas";
import Usuarios from './pages/Usuarios/Usuarios'; 
import Cadastro from './pages/Cadastro/Cadastro';

function App() {
  return (
    <BrowserRouter>
      <Routes>
          {/* Rotas públicas */}
          <Route path="/" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          
          {/* Rotas protegidas */}
          <Route path="/" element={<Login />} />
          <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/tarefas" element={<Tarefas />} />
          <Route path="/usuarios" element={<Usuarios />} />
        </Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
