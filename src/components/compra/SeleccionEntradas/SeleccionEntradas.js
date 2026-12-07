import "./SeleccionEntradas.css";
import { tiposEntrada, maximoEntradas } from "../../../data/compra";

function SeleccionEntradas({ entradas, totalEntradas, alCambiar }) {
    return (
        <section className="seleccion-entradas">
            <h2>Elige tus entradas</h2>
            <p className="entradas-aviso">
                Máximo {maximoEntradas} entradas por compra.
            </p>
            <ul className="entradas-lista">
                {tiposEntrada.map((tipo) => (
                    <li key={tipo.id} className="entradas-fila">
                        <div>
                            <strong>{tipo.nombre}</strong>
                            <span className="entradas-detalle">{tipo.detalle}</span>
                            <span className="entradas-precio">
                                S/ {tipo.precio.toFixed(2)}
                            </span>
                        </div>
                        <div className="entradas-control">
                            <button
                                aria-label={"Quitar entrada " + tipo.nombre}
                                disabled={entradas[tipo.id] === 0}
                                onClick={() => alCambiar(tipo.id, -1)}
                            >
                                −
                            </button>
                            <span className="entradas-cantidad">{entradas[tipo.id]}</span>
                            <button
                                aria-label={"Agregar entrada " + tipo.nombre}
                                disabled={totalEntradas >= maximoEntradas}
                                onClick={() => alCambiar(tipo.id, 1)}
                            >
                                +
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default SeleccionEntradas;
