

import { NavLink } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
    return (
        <aside className="sidebar">
            <h2>SGP</h2>

            <p>Sistema de Gerenciamento de Projetos</p>

            <nav>
                <ul>
                    <li>
                        <NavLink to="/dashboard">
                            Dashboard
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/projetos">
                            Projetos
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/tarefas">
                            Tarefas
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/usuarios">
                            Usuários
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
}

export default Sidebar;
