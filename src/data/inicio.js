import { peliculas } from "./peliculas";

export const peliculasCarrusel = peliculas.map((pelicula) => ({
    ...pelicula,
    imagen: pelicula.fondo,
}));
export const peliculasCartelera = peliculas.map((pelicula) => {
    const funciones =
        pelicula.funciones ||
        pelicula.horarios.map((hora) => ({ hora, formato: "2D Doblada" }));
    return {
        ...pelicula,
        imagen: pelicula.afiche,
        funciones,
        horarios: funciones.map((funcion) => funcion.hora),
        formatos: [
            ...new Set(funciones.map((funcion) => funcion.formato.split(" ")[0])),
        ],
    };
});

export const proximosEstrenos = [
    {
        id: 6,
        titulo: "Duna: Parte tres",
        imagen: "/img/hqdefault.jpg",
        trailer: "https://www.youtube.com/watch?v=fJd0NBX8Qb4",
        fecha: "PRÓXIMAMENTE",
        color: "#754457",
    },
    {
        id: 7,
        titulo: "Jumanji: En el mundo real",
        imagen: "/img/synopsis_poster.jpg",
        trailer: "https://www.youtube.com/watch?v=nIw1O3zvOfE",
        fuente: "https://jumanji.movie/",
        fecha: "PRÓXIMAMENTE",
        color: "#21666d",
    },
    {
        id: 8,
        titulo: "Shrek 5",
        imagen: "/img/shrek-5.jpg",
        trailer: "https://www.youtube.com/watch?v=CFeRaV32Zuo",
        fuente:
            "https://www.nbcuniversal.com/article/shrek-5-official-teaser-trailer-releases",
        fecha: "PRÓXIMAMENTE",
        color: "#426529",
    },
];

export const promocionPrincipal = {
    titulo: "COMBO CINEPLANET",
    descripcion: "Pop corn grande + 2 bebidas medianas",
    precio: "S/ 29.90",
    imagen: "/img/combo.png",
    alt: "Combo de pop corn y bebidas",
};
