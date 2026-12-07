import { useEffect, useRef, useState } from "react";
import TarjetaEstreno from "../TarjetaEstreno/TarjetaEstreno";
import { proximosEstrenos as estrenos } from "../../../data/inicio";
import "./ProximosEstrenos.css";

function ProximosEstrenos() {
    const [abierto, setAbierto] = useState(false);
    const botonCerrar = useRef(null);

    useEffect(() => {
        if (!abierto) return undefined;
        const anterior = document.activeElement;
        const manejarEscape = (evento) => {
            if (evento.key === "Escape") setAbierto(false);
        };
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", manejarEscape);
        botonCerrar.current?.focus();
        return () => {
            document.body.style.overflow = "";
            document.removeEventListener("keydown", manejarEscape);
            anterior?.focus();
        };
    }, [abierto]);

    function tarjetas() {
        return estrenos.map((estreno) => (
            <TarjetaEstreno key={estreno.id} {...estreno} />
        ));
    }

    return (
        <section className="proximos-estrenos" id="estrenos">
            <div className="estrenos-cabecera">
                <h2>Próximos estrenos</h2>
                <button
                    className="estrenos-ver-todos"
                    type="button"
                    onClick={() => setAbierto(true)}
                >
                    Ver próximos estrenos
                </button>
            </div>
            <div className="estrenos-grid">{tarjetas()}</div>
            {abierto && (
                <div
                    className="estrenos-modal-fondo"
                    onMouseDown={(evento) => {
                        if (evento.target === evento.currentTarget) setAbierto(false);
                    }}
                >
                    <section
                        className="estrenos-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="estrenos-modal-titulo"
                    >
                        <header className="estrenos-modal-cabecera">
                            <div>
                                <span className="estrenos-modal-etiqueta">CINEPLANET</span>
                                <h2 id="estrenos-modal-titulo">Próximos estrenos</h2>
                                <p>{estrenos.length} películas por descubrir</p>
                            </div>
                            <button
                                ref={botonCerrar}
                                className="estrenos-modal-cerrar"
                                type="button"
                                onClick={() => setAbierto(false)}
                                aria-label="Cerrar próximos estrenos"
                            >
                                ×
                            </button>
                        </header>
                        <div className="estrenos-modal-grid">{tarjetas()}</div>
                    </section>
                </div>
            )}
        </section>
    );
}

export default ProximosEstrenos;
