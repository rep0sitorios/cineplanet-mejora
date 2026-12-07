import "./InfoPelicula.css";

function InfoPelicula({ pelicula }) {
    return (
        <aside className="info-pelicula">
            <div className="info-pelicula-texto">
                <h1>{pelicula.titulo}</h1>
                <p className="info-pelicula-datos">
                    {[pelicula.genero, pelicula.duracion, pelicula.clasificacion]
                        .filter(Boolean)
                        .join(" | ")}
                </p>
                <a
                    className="info-pelicula-trailer"
                    href={pelicula.trailer}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver tráiler de ${pelicula.titulo} (abre en otra pestaña)`}
                >
                    Ver tráiler
                </a>
            </div>
            <div className="info-pelicula-afiche">
                {pelicula.estreno && (
                    <span className="info-pelicula-estreno">Estreno</span>
                )}
                <img src={pelicula.afiche} alt={"Afiche de " + pelicula.titulo} />
            </div>
        </aside>
    );
}

export default InfoPelicula;
