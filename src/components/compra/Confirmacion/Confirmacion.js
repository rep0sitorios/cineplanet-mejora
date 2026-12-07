import "./Confirmacion.css";

function Confirmacion({
    pelicula,
    cine,
    fecha,
    funcion,
    asientos,
    total,
    correo,
    codigo,
    alVolver,
}) {
    return (
        <section className="confirmacion">
            <h2>¡Compra confirmada!</h2>

            <p className="confirmacion-codigo">
                Tu código es <strong>{codigo}</strong>
            </p>

            <dl className="confirmacion-detalle">
                <dt>Película</dt>
                <dd>{pelicula.titulo}</dd>

                <dt>Cine</dt>
                <dd>{cine}</dd>

                <dt>Función</dt>
                <dd>
                    {fecha.texto}, {funcion.hora} ({funcion.formato})
                </dd>

                <dt>Asientos</dt>
                <dd>{asientos.join(", ")}</dd>

                <dt>Correo</dt>
                <dd>{correo}</dd>

                <dt>Total pagado</dt>
                <dd>S/ {total.toFixed(2)}</dd>
            </dl>

            <button className="confirmacion-boton" onClick={alVolver}>
                Volver al inicio
            </button>
        </section>
    );
}

export default Confirmacion;
