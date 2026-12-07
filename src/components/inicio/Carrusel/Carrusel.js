import { useState, useEffect } from "react";
import { peliculasCarrusel as peliculas } from "../../../data/inicio";
import "./Carrusel.css";

function Carrucel({ onComprar }) {
    const [actual, setActual] = useState(0);

    useEffect(() => {
        const intervalo = setInterval(() => {
            setActual((prev) => (prev + 1) % peliculas.length);
        }, 5000);

        return () => clearInterval(intervalo);
    }, [actual]);

    const pelicula = peliculas[actual];

    const anterior = (actual - 1 + peliculas.length) % peliculas.length;

    const siguiente = (actual + 1) % peliculas.length;

    return (
        <section className="carrucel-seccion">
            <div className="carrucel-contenedor">
                <button
                    className="carrucel-lateral lateral-izquierda"
                    onClick={() => setActual(anterior)}
                    aria-label="Película anterior"
                >
                    <img src={peliculas[anterior].imagen} alt="" />

                    <span className="carrucel-flecha">&#10094;</span>
                </button>

                <div className="carrucel" key={actual}>
                    <img
                        className="carrucel-imagen"
                        src={pelicula.imagen}
                        alt={pelicula.titulo}
                    />

                    <div className="carrucel-contenido">
                        <span className="carrucel-etiqueta">PELÍCULA DESTACADA</span>

                        <h1>
                            {pelicula.tituloCarrusel}
                            <span>{pelicula.subtitulo}</span>
                        </h1>

                        <h4>{pelicula.frase}</h4>

                        <p>
                            {pelicula.descripcion}
                            <br />
                            Vívela en la pantalla más grande.
                        </p>

                        <div className="carrucel-botones">
                            <button
                                className="btn-comprar"
                                onClick={() => onComprar(pelicula)}
                            >
                                Comprar entradas
                            </button>

                            <a
                                className="btn-trailer"
                                href={pelicula.trailer}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Ver tráiler de ${pelicula.titulo} (abre en otra pestaña)`}
                            >
                                ▶ Ver tráiler
                            </a>
                        </div>
                    </div>
                </div>

                <button
                    className="carrucel-lateral lateral-derecha"
                    onClick={() => setActual(siguiente)}
                    aria-label="Película siguiente"
                >
                    <img src={peliculas[siguiente].imagen} alt="" />

                    <span className="carrucel-flecha">&#10095;</span>
                </button>
            </div>

            <div className="carrucel-indicadores">
                {peliculas.map((item, index) => (
                    <button
                        key={index}
                        className={actual === index ? "activo" : ""}
                        onClick={() => setActual(index)}
                        aria-label={item.titulo}
                        aria-current={actual === index ? "true" : undefined}
                    />
                ))}
            </div>
        </section>
    );
}

export default Carrucel;
