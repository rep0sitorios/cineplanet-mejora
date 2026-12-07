import "./IndicadorPasos.css";

const nombres = ["Función", "Entradas", "Asientos", "Dulcería", "Pago"];

function IndicadorPasos({ paso }) {
    return (
        <ol className="indicador-pasos">
            {nombres.map((nombre, i) => {
                let clase = "indicador-paso";

                if (i + 1 < paso) clase += " hecho";
                if (i + 1 === paso) clase += " actual";

                return (
                    <li key={nombre} className={clase}>
                        <span className="indicador-numero">
                            {i + 1 < paso ? "✓" : i + 1}
                        </span>
                        <span className="indicador-nombre">{nombre}</span>
                    </li>
                );
            })}
        </ol>
    );
}

export default IndicadorPasos;
