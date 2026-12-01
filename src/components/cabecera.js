import "./cabecera.css";

function Cabecera({ onAction }) {
    return (
        <header className="site-header">
            <nav className="header-inner" aria-label="Navegación principal">
                <button
                    className="brand"
                    onClick={onAction}
                    aria-label="Cineplanet, ir al inicio"
                >
                    cine<span>planet</span>
                    <i aria-hidden="true" />
                </button>
                <button className="header-link location-link" onClick={onAction}>
                    <span aria-hidden="true">⌖</span> Lima
                </button>
                <button className="header-link cinema-link" onClick={onAction}>
                    Cineplanet Jockey Plaza <span aria-hidden="true">⌄</span>
                </button>
                <button className="header-search" onClick={onAction}>
                    <span aria-hidden="true">⌕</span> Buscar películas, estrenos...
                </button>
                <button className="header-link hide-small" onClick={onAction}>
                    Promociones
                </button>
                <button className="header-link hide-small" onClick={onAction}>
                    Club Cineplanet
                </button>
                <button className="login-button" onClick={onAction}>
                    Iniciar sesión
                </button>
            </nav>
        </header>
    );
}

export default Cabecera;
