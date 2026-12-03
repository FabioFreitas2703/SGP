
import { FaUserCircle } from 'react-icons/fa';

import { obterUsuario } from '../../services/authService';
import './Header.css';

function Header({ titulo, usuario, statusUsuario, onLogout }) {

    const usuarioLogado = obterUsuario();

    const nomeExibicao = usuarioLogado?.perfil === 'ADMIN'
        ? 'Administrador'
        : usuarioLogado?.nome || usuario || 'Usuário';

    const statusReal = usuarioLogado?.status || statusUsuario;

    const status = {
        ATIVO: {
            texto: 'Ativo',
            classe: 'status-ativo'
        },
        INATIVO: {
            texto: 'Inativo',
            classe: 'status-inativo'
        },
        BLOQUEADO: {
            texto: 'Bloqueado',
            classe: 'status-bloqueado'
        }
    };

    const statusAtual = status[statusReal];

    return (
        <header className="dashboard-header">
            <h2>{titulo}</h2>

            <div className="header-user">

                <div className="header-identificacao">
                    <FaUserCircle className="header-user-icon" />
                    <span>Bem-vindo, {nomeExibicao}!</span>
                </div>

                {statusAtual && (
                    <span className={`usuario-status ${statusAtual.classe}`}>
                        <span className="status-bolinha"></span>
                        {statusAtual.texto}
                    </span>
                )}

                <button
                    onClick={onLogout}
                    className="logout-button"
                >
                    Sair
                </button>
            </div>
        </header>
    );
}

export default Header;
