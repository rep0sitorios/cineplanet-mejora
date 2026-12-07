import "./SeleccionAsientos.css";
import {
    filasAsientos,
    columnasAsientos,
    asientosOcupados,
} from "../../../data/compra";

function SeleccionAsientos({ cantidad, asientos, alAlternar }) {
    return (
        <section className="seleccion-asientos">
            <h2>Elige tus asientos</h2>
            <p className="asientos-aviso">
                Elegiste {asientos.length} de {cantidad}.
            </p>

            <div className="asientos-sala">
                <div className="asientos-pantalla">Pantalla</div>
                {filasAsientos.map((fila) => (
                    <div key={fila} className="asientos-fila">
                        <span className="asientos-letra">{fila}</span>
                        {columnasAsientos.map((columna) => {
                            const id = fila + columna;
                            let clase = "asiento";
                            if (asientosOcupados.includes(id)) clase += " ocupado";
                            if (asientos.includes(id)) clase += " elegido";
                            return (
                                <button
                                    key={id}
                                    className={clase}
                                    aria-label={"Asiento " + id}
                                    disabled={asientosOcupados.includes(id)}
                                    onClick={() => alAlternar(id)}
                                >
                                    {columna}
                                </button>
                            );
                        })}
                    </div>
                ))}
            </div>

            <div className="asientos-leyenda">
                <span>
                    <i className="asiento-muestra"></i> Libre
                </span>
                <span>
                    <i className="asiento-muestra elegido"></i> Tuyo
                </span>
                <span>
                    <i className="asiento-muestra ocupado"></i> Ocupado
                </span>
            </div>
        </section>
    );
}

export default SeleccionAsientos;
