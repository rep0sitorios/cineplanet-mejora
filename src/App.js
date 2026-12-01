import { useEffect, useState } from "react";
import Cabecera from "./components/cabecera";
import "./App.css";

const slides = [
    {
        title: "OPERACIÓN",
        accent: "TITÁN",
        label: "ESTRENO DESTACADO",
        slogan: "EL TIEMPO SE AGOTA. LA MISIÓN ES AHORA.",
        image: "/img/carrusel/titan.png",
        alt: "Personaje futurista de Operación Titán",
    },
    {
        title: "EL MISTERIO",
        accent: "DEL PARQUE",
        label: "EVENTO DESTACADO",
        slogan: "ENTRAS Y NUNCA SALES.",
        image: "/img/carrusel/parque.png",
        alt: "Afiche de El misterio del parque",
    },
    {
        title: "DARK",
        accent: "SHADOWS",
        label: "EVENTO DESTACADO",
        slogan: "CADA FAMILIA TIENE SUS DEMONIOS.",
        image: "/img/carrusel/sombras.png",
        alt: "Afiche de Dark Shadows",
    },
    {
        title: "ICE AGE",
        accent: "EL DESHIELO",
        label: "EVENTO DESTACADO",
        slogan: "LA AVENTURA CONTINÚA BAJO CERO.",
        image: "/img/carrusel/hielo.png",
        alt: "Afiche de Ice Age: The Meltdown",
    },
    {
        title: "JACK IN",
        accent: "THE BOX",
        label: "EVENTO DESTACADO",
        slogan: "UNA VEZ ABIERTA LA CAJA, NO HAY ESCAPATORIA.",
        image: "/img/carrusel/caja.png",
        alt: "Afiche de The Jack in the Box: Awakening",
    },
];

const movies = [
    {
        title: "HORIZONTE DELTA",
        image: "/img/horizonte.png",
        genre: "Ciencia ficción · Aventura",
        rating: "14",
        times: "14:00 · 16:30 · 19:30",
    },
    {
        title: "EL BOSQUE LUMINOSO",
        image: "/img/bosque.png",
        genre: "Fantasía · Familiar",
        rating: "APT",
        times: "12:30 · 15:30 · 18:30",
    },
    {
        title: "RIVALES EN LA PISTA",
        image: "/img/rivales.png",
        genre: "Acción · Deporte",
        rating: "14",
        times: "14:30 · 17:00 · 19:30",
    },
    {
        title: "LA CASA DEL LAGO",
        image: "/img/lago.png",
        genre: "Terror · Suspenso",
        rating: "18",
        times: "16:30 · 19:30 · 22:00",
    },
    {
        title: "NIKO Y EL PLANETA AZUL",
        image: "/img/niko.png",
        genre: "Animación · Familiar",
        rating: "APT",
        times: "13:30 · 16:30 · 18:30",
    },
];

const upcoming = [
    {
        title: "EL ÚLTIMO EXPLORADOR",
        image: "/img/explorador.png",
        date: "30 ENE",
        color: "rose",
    },
    {
        title: "EL LEGADO DE ASTER",
        image: "/img/legado.png",
        date: "06 FEB",
        color: "teal",
    },
    {
        title: "UN VERANO INOLVIDABLE",
        image: "/img/verano.png",
        date: "13 FEB",
        color: "purple",
    },
];

function App() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const slide = slides[activeSlide];

    useEffect(() => {
        const timer = window.setInterval(
            () => setActiveSlide((current) => (current + 1) % slides.length),
            5000,
        );
        return () => window.clearInterval(timer);
    }, [activeSlide]);

    useEffect(() => {
        if (!modalOpen) return undefined;
        const onKeyDown = (event) => {
            if (event.key === "Escape") setModalOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [modalOpen]);

    const openModal = () => setModalOpen(true);
    const moveSlide = (step) =>
        setActiveSlide(
            (current) => (current + step + slides.length) % slides.length,
        );

    return (
        <div className="app-shell">
            <Cabecera onAction={openModal} />
            <main>
                <section
                    className="hero"
                    aria-label="Eventos destacados"
                    aria-roledescription="carrusel"
                >
                    <div className="hero-copy" aria-live="polite">
                        <span className="eyebrow">{slide.label}</span>
                        <h1>
                            {slide.title}
                            <br />
                            <span>{slide.accent}</span>
                        </h1>
                        <p className="hero-tagline">{slide.slogan}</p>
                        <p className="hero-description">
                            Vive una experiencia única en la pantalla más grande.
                        </p>
                        <div className="hero-actions">
                            <button className="button button-primary" onClick={openModal}>
                                Comprar entradas
                            </button>
                            <button className="button button-secondary" onClick={openModal}>
                                <span aria-hidden="true">▶</span> Ver tráiler
                            </button>
                        </div>
                    </div>
                    <div className="hero-art">
                        <img src={slide.image} alt={slide.alt} key={slide.image} />
                    </div>
                    <div
                        className="carousel-controls"
                        aria-label="Controles del carrusel"
                    >
                        <button
                            className="carousel-arrow"
                            onClick={() => moveSlide(-1)}
                            aria-label="Evento anterior"
                        >
                            ‹
                        </button>
                        <div className="carousel-dots">
                            {slides.map((item, index) => (
                                <button
                                    key={item.image}
                                    className={`carousel-dot ${index === activeSlide ? "active" : ""}`}
                                    onClick={() => setActiveSlide(index)}
                                    aria-label={`Mostrar ${item.title} ${item.accent}`}
                                    aria-current={index === activeSlide ? "true" : undefined}
                                />
                            ))}
                        </div>
                        <button
                            className="carousel-arrow"
                            onClick={() => moveSlide(1)}
                            aria-label="Siguiente evento"
                        >
                            ›
                        </button>
                    </div>
                </section>

                <section className="section" aria-labelledby="movies-title">
                    <div className="section-heading">
                        <h2 id="movies-title">Películas en cartelera</h2>
                        <button className="text-button" onClick={openModal}>
                            Ver toda la cartelera →
                        </button>
                    </div>
                    <div className="movie-grid">
                        {movies.map((movie) => (
                            <article className="movie-card" key={movie.title}>
                                <img src={movie.image} alt="" className="movie-poster" />
                                <div className="movie-info">
                                    <h3>{movie.title}</h3>
                                    <p>{movie.genre}</p>
                                    <div className="movie-tags">
                                        <span>2D</span>
                                        <span>{movie.rating}</span>
                                        <span>ESP</span>
                                    </div>
                                    <p className="movie-times">{movie.times}</p>
                                    <button
                                        className="card-action"
                                        onClick={openModal}
                                        aria-label={`Ver funciones de ${movie.title}`}
                                    >
                                        Ver funciones →
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="section" aria-labelledby="upcoming-title">
                    <div className="section-heading">
                        <h2 id="upcoming-title">
                            <span className="heading-accent" />
                            Próximos estrenos
                        </h2>
                        <button className="text-button" onClick={openModal}>
                            Ver próximos estrenos →
                        </button>
                    </div>
                    <div className="upcoming-grid">
                        {upcoming.map((item) => (
                            <article
                                className={`upcoming-card ${item.color}`}
                                key={item.title}
                            >
                                <div className="upcoming-copy">
                                    <h3>{item.title}</h3>
                                    <button
                                        onClick={openModal}
                                        aria-label={`Conocer ${item.title}`}
                                    >
                                        Conocer más →
                                    </button>
                                </div>
                                <img src={item.image} alt="" />
                                <span className="release-date">{item.date}</span>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="promotion" aria-labelledby="promotion-title">
                    <div className="promotion-copy">
                        <span>PROMOCIÓN</span>
                        <h2 id="promotion-title">COMBO CINEPLANET</h2>
                        <p>Pop corn grande + 2 bebidas medianas</p>
                    </div>
                    <button
                        className="promotion-price"
                        onClick={openModal}
                        aria-label="Conocer promoción Combo Cineplanet por S/ 29.90"
                    >
                        S/ 29.90 →
                    </button>
                    <img src="/img/combo.png" alt="Combo de pop corn Cineplanet" />
                </section>

                <section className="club" aria-labelledby="club-title">
                    <div>
                        <span>CLUB CINEPLANET</span>
                        <h2 id="club-title">Tu cine, con más beneficios.</h2>
                        <p>Acumula puntos, recibe descuentos y disfruta más.</p>
                    </div>
                    <div className="club-perks">
                        <span>
                            ◌<small>Acumula puntos</small>
                        </span>
                        <span>
                            %<small>Descuentos</small>
                        </span>
                        <span>
                            ★<small>Beneficios</small>
                        </span>
                    </div>
                    <button className="button button-primary" onClick={openModal}>
                        Únete al Club
                    </button>
                </section>
            </main>

            {modalOpen && (
                <div
                    className="modal-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setModalOpen(false);
                    }}
                >
                    <div
                        className="modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                    >
                        <button
                            className="modal-close"
                            onClick={() => setModalOpen(false)}
                            aria-label="Cerrar ventana"
                        >
                            ×
                        </button>
                        <span className="modal-symbol" aria-hidden="true">
                            ✦
                        </span>
                        <h2 id="modal-title">En creacion</h2>
                        <p>Estamos preparando esta función para ti.</p>
                        <button
                            className="button button-primary"
                            onClick={() => setModalOpen(false)}
                        >
                            Entendido
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
