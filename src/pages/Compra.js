import PaginaCompra from "../components/compra/PaginaCompra/PaginaCompra";

function Compra({
    pelicula,
    ciudad,
    cine,
    alCambiarCiudad,
    alCambiarCine,
    alDulceria,
    alVolver,
}) {
    return (
        <PaginaCompra
            pelicula={pelicula}
            ciudadInicial={ciudad}
            cineInicial={cine}
            alCambiarCiudad={alCambiarCiudad}
            alCambiarCine={alCambiarCine}
            alDulceria={alDulceria}
            alVolver={alVolver}
        />
    );
}

export default Compra;
