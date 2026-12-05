import "./cabecera.css";

function Cabecera() {
    return (
        <>
        <header className="cabecera">
            <div className="logo">
                <img className="logo-img" src="/img/icons/logo.svg" />
                <span>Cineplanet</span>
            </div>
            <nav className="navegacion">
                <select aria-label="Ciudad">
                    <option>Lima</option>
                </select>

                <select aria-label="Cine">
                    <option>Cineplanet Jockey Plaza</option>
                </select>

                <input
                    type="search"
                    placeholder="Buscar películas, estrenos..."
                    aria-label="Buscar películas"
                />

                <a href="#promociones">Promociones</a>
                <a href="#club">Club Cineplanet</a>

                <button className="btn-sesion">Iniciar sesión</button>
            </nav>
        </header>
        <span className="linea"></span>
        </>
    );
}

export default Cabecera;
