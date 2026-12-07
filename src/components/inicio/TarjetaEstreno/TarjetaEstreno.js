import "./TarjetaEstreno.css";

function TarjetaEstreno({ titulo, imagen, trailer, fecha, color }) {
    return (
        <article className="tarjeta-estreno" style={{ backgroundColor: color }}>
            <a
                className="estreno-enlace"
                href={trailer}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver tráiler de ${titulo} (abre en otra pestaña)`}
            >
                <div className="estreno-texto">
                    <h3>{titulo}</h3>
                    <span className="estreno-trailer" aria-hidden="true">
                        ▶ Ver tráiler
                    </span>
                    <span className="estreno-fecha">{fecha}</span>
                </div>
                <img
                    className="estreno-imagen"
                    src={imagen}
                    alt={titulo}
                    loading="lazy"
                />
            </a>
        </article>
    );
}

export default TarjetaEstreno;
