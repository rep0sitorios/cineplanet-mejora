import "./ResumenCompra.css";

function ResumenCompra({
    cine,
    fecha,
    funcion,
    totalEntradas,
    asientos,
    total,
    mostrarBoton,
    textoBoton,
    botonActivo,
    alContinuar,
}) {
    return (
        <div className="resumen-compra">
            <div className="resumen-datos">
                {cine !== "" && <p>{cine}</p>}
                {funcion !== null && (
                    <p>
                        {fecha.texto}, {funcion.hora} ({funcion.formato})
                    </p>
                )}
                {totalEntradas > 0 && <p>{totalEntradas} entradas</p>}
                {asientos.length > 0 && <p>Asientos: {asientos.join(", ")}</p>}
                {cine === "" && (
                    <p className="resumen-vacio">Aún no elegiste tu función.</p>
                )}
            </div>
            <div className="resumen-total">
                <strong>S/ {total.toFixed(2)}</strong>
                {mostrarBoton && (
                    <button
                        className="resumen-boton"
                        disabled={!botonActivo}
                        onClick={alContinuar}
                    >
                        {textoBoton}
                    </button>
                )}
            </div>
        </div>
    );
}

export default ResumenCompra;
