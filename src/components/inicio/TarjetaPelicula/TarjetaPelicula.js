import "./TarjetaPelicula.css";

function TarjetaPelicula({
    titulo,
    imagen,
    respaldo,
    trailer,
    genero,
    funciones,
    formatos,
    horarios,
    onComprar,
}) {
    const sesiones =
        funciones || horarios.map((hora) => ({ hora, formato: "2D Doblada" }));
    const formatosVisibles = formatos || [
        ...new Set(sesiones.map(({ formato }) => formato.split(" ")[0])),
    ];
    return (
        <article className="tarjeta-pelicula">
            <a
                className="pelicula-afiche"
                href={trailer}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver tráiler de ${titulo} (abre en otra pestaña)`}
            >
                <img
                    className="pelicula-imagen"
                    src={imagen}
                    alt={titulo}
                    loading="lazy"
                />
                <span className="pelicula-ver-trailer" aria-hidden="true">
                    ▶ Ver tráiler
                </span>
            </a>
            <div className="pelicula-informacion">
                <h3>{titulo}</h3>
                <p className="pelicula-genero">{genero}</p>
                <div className="pelicula-formatos">
                    {formatosVisibles.map((formato) => (
                        <span key={formato} className={`formato formato-${formato}`}>
                            {formato}
                        </span>
                    ))}
                </div>
                <div className="pelicula-horarios">
                    {sesiones.map(({ hora, formato }) => (
                        <span key={`${hora}-${formato}`}>
                            {hora} · {formato}
                        </span>
                    ))}
                </div>
                <button
                    className="pelicula-comprar"
                    type="button"
                    onClick={onComprar}
                    aria-label={`Ver funciones de ${titulo}`}
                >
                    Ver funciones
                </button>
            </div>
        </article>
    );
}

export default TarjetaPelicula;
