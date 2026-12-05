import { useState, useEffect } from "react";
import "./carrucel.css";

const peliculas = [
    {
        titulo: "LOS JUEGOS DEL HAMBRE",
        subtitulo: "AMANECER EN LA COSECHA",
        frase: "TODO SACRIFICIO TIENE UN PRECIO.",
        descripcion: "Una nueva historia de supervivencia en Panem.",
        imagen: "/img/carrusel/hambre.jpg",
    },
    {
        titulo: "SPIDER-MAN",
        subtitulo: "UN NUEVO DÍA",
        frase: "UN NUEVO COMIENZO. UNA NUEVA MISIÓN.",
        descripcion: "Peter Parker enfrenta nuevos desafíos y amenazas.",
        imagen: "/img/carrusel/spiderman.jpg",
    },
    {
        titulo: "EL GATO",
        subtitulo: "CON SOMBRERO",
        frase: "LA DIVERSIÓN NO TIENE LÍMITES.",
        descripcion: "Una aventura llena de imaginación, humor y diversión.",
        imagen: "/img/carrusel/gato.jpg",
    },
    {
        titulo: "GODZILLA",
        subtitulo: "MINUS ZERO",
        frase: "LA HUMANIDAD ENFRENTA UNA NUEVA AMENAZA.",
        descripcion: "El regreso del legendario monstruo cambiará todo.",
        imagen: "/img/carrusel/godzilla.jpg",
    },
    {
        titulo: "LA GRAN SANGRE",
        subtitulo: "OJO X OJO",
        frase: "LA JUSTICIA TIENE UN PRECIO.",
        descripcion: "Los héroes regresan para enfrentar nuevos enemigos.",
        imagen: "/img/carrusel/sangre.jpg",
    },
];

function Carrucel() {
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
                        <span className="carrucel-etiqueta">ESTRENO DESTACADO</span>

                        <h1>
                            {pelicula.titulo}
                            <span>{pelicula.subtitulo}</span>
                        </h1>

                        <h4>{pelicula.frase}</h4>

                        <p>
                            {pelicula.descripcion}
                            <br />
                            Vívela en la pantalla más grande.
                        </p>

                        <div className="carrucel-botones">
                            <button className="btn-comprar">Comprar entradas</button>

                            <button className="btn-trailer">▷ Ver tráiler</button>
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
