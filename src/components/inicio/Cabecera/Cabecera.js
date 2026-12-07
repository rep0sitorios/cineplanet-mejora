import "./Cabecera.css";
import { cines } from "../../../data/cines";

function Cabecera({ ciudad, cine, alCambiarCiudad, alCambiarCine }) {
    function cambiarCiudad(evento) {
        const nuevaCiudad = evento.target.value;

        alCambiarCiudad(nuevaCiudad);
        alCambiarCine(cines[nuevaCiudad][0]);
    }

    return (
        <>
            <header className="cabecera">
                <div className="logo">
                    <img
                        className="logo-img"
                        src="/img/icons/logo.svg"
                        alt="Cineplanet"
                    />
                    <span>Cineplanet</span>
                </div>

                <nav className="navegacion">
                    <select aria-label="Ciudad" value={ciudad} onChange={cambiarCiudad}>
                        {Object.keys(cines).map((nombreCiudad) => (
                            <option key={nombreCiudad} value={nombreCiudad}>
                                {nombreCiudad}
                            </option>
                        ))}
                    </select>

                    <select
                        aria-label="Cine"
                        value={cine}
                        onChange={(evento) => alCambiarCine(evento.target.value)}
                    >
                        {cines[ciudad].map((nombreCine) => (
                            <option key={nombreCine} value={nombreCine}>
                                {nombreCine}
                            </option>
                        ))}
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
