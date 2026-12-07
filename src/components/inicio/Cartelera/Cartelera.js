import { useEffect, useRef, useState } from "react";
import TarjetaPelicula from "../TarjetaPelicula/TarjetaPelicula";
import { peliculasCartelera as peliculas } from "../../../data/inicio";
import "./Cartelera.css";

function Cartelera({ onComprar }) {
    const [abierta, setAbierta] = useState(false);
    const botonCerrar = useRef(null);

    useEffect(() => {
        if (!abierta) return undefined;
        const anterior = document.activeElement;
        const escapar = (evento) => {
            if (evento.key === "Escape") setAbierta(false);
        };
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", escapar);
        botonCerrar.current?.focus();
        return () => {
            document.body.style.overflow = "";
            document.removeEventListener("keydown", escapar);
            anterior?.focus();
        };
    }, [abierta]);

    function comprar(pelicula) {
        setAbierta(false);
        onComprar(pelicula);
    }

    function renderPeliculas() {
        return peliculas.map((pelicula) => (
            <TarjetaPelicula
                key={pelicula.id}
                titulo={pelicula.titulo}
                imagen={pelicula.imagen}
                respaldo={pelicula.fondo}
                trailer={pelicula.trailer}
                funciones={pelicula.funciones}
                genero={pelicula.genero}
                formatos={pelicula.formatos}
                horarios={pelicula.horarios}
                onComprar={() => comprar(pelicula)}
            />
        ));
    }

    return (
        <section className="cartelera" id="cartelera">
            <div className="cartelera-cabecera">
                <h2>Películas en cartelera</h2>
                <button
                    className="cartelera-ver-todas"
                    type="button"
                    onClick={() => setAbierta(true)}
                >
                    Ver toda la cartelera
                </button>
            </div>
            <div className="cartelera-grid">{renderPeliculas()}</div>
            {abierta && (
                <div
                    className="cartelera-modal-fondo"
                    onMouseDown={(evento) => {
                        if (evento.target === evento.currentTarget) setAbierta(false);
                    }}
                >
                    <section
                        className="cartelera-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cartelera-modal-titulo"
                    >
                        <header className="cartelera-modal-cabecera">
                            <div>
                                <span className="cartelera-modal-etiqueta">CINEPLANET</span>
                                <h2 id="cartelera-modal-titulo">Toda la cartelera</h2>
                                <p>{peliculas.length} películas para elegir</p>
                            </div>
                            <button
                                ref={botonCerrar}
                                className="cartelera-modal-cerrar"
                                type="button"
                                onClick={() => setAbierta(false)}
                                aria-label="Cerrar cartelera"
                            >
                                ×
                            </button>
                        </header>
                        <div className="cartelera-modal-grid">{renderPeliculas()}</div>
                    </section>
                </div>
            )}
        </section>
    );
}

export default Cartelera;
