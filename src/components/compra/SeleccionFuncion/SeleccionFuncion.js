import "./SeleccionFuncion.css";
import { generarFechas } from "../../../data/compra";
import { cines } from "../../../data/cines";

function SeleccionFuncion({
    ciudad,
    cine,
    fecha,
    funcion,
    alElegirCiudad,
    alElegirCine,
    alElegirFecha,
    alElegirFuncion,
    pelicula,
}) {
    const fechas = generarFechas();
    const cinesCiudad = cines[ciudad] || [];

    return (
        <section className="seleccion-funcion">
            <h2>Elige tu función</h2>

            <div className="funcion-ubicacion">
                <label className="funcion-campo">
                    <span className="funcion-titulo">Ciudad</span>
                    <select
                        value={ciudad}
                        onChange={(e) => {
                            const nuevaCiudad = e.target.value;
                            alElegirCiudad(nuevaCiudad, cines[nuevaCiudad][0]);
                        }}
                    >
                        {Object.keys(cines).map((nombreCiudad) => (
                            <option key={nombreCiudad} value={nombreCiudad}>
                                {nombreCiudad}
                            </option>
                        ))}
                    </select>
                </label>

                {cinesCiudad.length > 0 && (
                    <div className="funcion-campo">
                        <span className="funcion-titulo">Cine</span>
                        <select value={cine} onChange={(e) => alElegirCine(e.target.value)}>
                            {cinesCiudad.map((nombre) => (
                                <option key={nombre} value={nombre}>
                                    {nombre}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </div>

            {cine !== "" && (
                <div className="funcion-campo">
                    <span className="funcion-titulo">Fecha</span>
                    <div className="funcion-fechas">
                        {fechas.map((f) => (
                            <button
                                key={f.id}
                                className={
                                    f.id === fecha.id ? "funcion-fecha activo" : "funcion-fecha"
                                }
                                onClick={() => alElegirFecha(f)}
                            >
                                <span>{f.dia}</span>
                                <strong>{f.numero}</strong>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {cine !== "" &&
                [
                    ...new Set(
                        pelicula.funciones.map(
                            (funcionDisponible) => funcionDisponible.formato,
                        ),
                    ),
                ].map((formato) => (
                    <div key={formato} className="funcion-campo">
                        <span className="funcion-titulo">{formato}</span>
                        <div className="funcion-horas">
                            {pelicula.funciones
                                .filter((h) => h.formato === formato)
                                .map((h) => {
                                    const elegido =
                                        funcion !== null &&
                                        funcion.hora === h.hora &&
                                        funcion.formato === h.formato;
                                    return (
                                        <button
                                            key={h.hora}
                                            className={
                                                elegido ? "funcion-hora activo" : "funcion-hora"
                                            }
                                            onClick={() => alElegirFuncion(h)}
                                        >
                                            {h.hora}
                                        </button>
                                    );
                                })}
                        </div>
                    </div>
                ))}
        </section>
    );
}

export default SeleccionFuncion;
