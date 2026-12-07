import { useState, useEffect } from "react";
import "./PaginaCompra.css";
import { tiposEntrada, maximoEntradas, generarFechas } from "../../../data/compra";
import InfoPelicula from "../InfoPelicula/InfoPelicula";
import IndicadorPasos from "../IndicadorPasos/IndicadorPasos";
import SeleccionFuncion from "../SeleccionFuncion/SeleccionFuncion";
import SeleccionEntradas from "../SeleccionEntradas/SeleccionEntradas";
import SeleccionAsientos from "../SeleccionAsientos/SeleccionAsientos";
import Pago from "../Pago/Pago";
import Confirmacion from "../Confirmacion/Confirmacion";
import ResumenCompra from "../ResumenCompra/ResumenCompra";

const textosBoton = { 1: "Elegir entradas", 2: "Elegir asientos", 3: "Ir a pagar" };

function PaginaCompra({ pelicula, ciudadInicial = "Lima", cineInicial = "", alCambiarCiudad, alCambiarCine, alDulceria, alVolver }) {
    const [paso, setPaso] = useState(1);
    const [ciudad, setCiudad] = useState(ciudadInicial);
    const [cine, setCine] = useState(cineInicial);
    const [fecha, setFecha] = useState(generarFechas()[0]);
    const [funcion, setFuncion] = useState(null);
    const [entradas, setEntradas] = useState({ general: 0, ninos: 0, mayores: 0 });
    const [asientos, setAsientos] = useState([]);
    const [codigo, setCodigo] = useState("");

    const totalEntradas = tiposEntrada.reduce((suma, t) => suma + entradas[t.id], 0);
    const total = tiposEntrada.reduce((suma, t) => suma + entradas[t.id] * t.precio, 0);

    useEffect(() => {
        setFuncion(null);
    }, [cine, fecha]);

    useEffect(() => {
        setAsientos([]);
    }, [totalEntradas]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [paso]);

    function cambiarEntrada(id, cambio) {
        const nueva = entradas[id] + cambio;
        if (nueva < 0) return;
        if (cambio > 0 && totalEntradas >= maximoEntradas) return;
        setEntradas({ ...entradas, [id]: nueva });
    }

    function alternarAsiento(id) {
        if (asientos.includes(id)) {
            setAsientos(asientos.filter((a) => a !== id));
        } else if (asientos.length < totalEntradas) {
            setAsientos([...asientos, id]);
        }
    }

    function pagar() {
        setCodigo("CP" + Math.floor(100000 + Math.random() * 900000));
        setPaso(5);
    }

    function retroceder() {
        if (paso === 1) {
            alVolver();
        } else {
            setPaso(paso - 1);
        }
    }

    let puedeContinuar = false;
    if (paso === 1) puedeContinuar = cine !== "" && funcion !== null;
    if (paso === 2) puedeContinuar = totalEntradas > 0;
    if (paso === 3) puedeContinuar = asientos.length === totalEntradas;

    return (
        <div className="pagina-compra">
            <InfoPelicula pelicula={pelicula} />
            <div className="compra-principal">
                {paso < 5 && (
                    <button className="compra-volver" onClick={retroceder}>
                        {paso === 1 ? "‹ Volver al inicio" : "‹ Atrás"}
                    </button>
                )}
                <IndicadorPasos paso={paso} />

                {paso === 1 && (
                    <SeleccionFuncion
                        ciudad={ciudad}
                        cine={cine}
                        fecha={fecha}
                        funcion={funcion}
                        pelicula={pelicula}
                        alElegirCiudad={(nuevaCiudad, primerCine) => { setCiudad(nuevaCiudad); setCine(primerCine); alCambiarCiudad(nuevaCiudad); alCambiarCine(primerCine); }}
                        alElegirCine={(nuevoCine) => { setCine(nuevoCine); alCambiarCine(nuevoCine); }}
                        alElegirFecha={setFecha}
                        alElegirFuncion={setFuncion}
                    />
                )}
                {paso === 2 && (
                    <SeleccionEntradas entradas={entradas} totalEntradas={totalEntradas} alCambiar={cambiarEntrada} />
                )}
                {paso === 3 && (
                    <SeleccionAsientos cantidad={totalEntradas} asientos={asientos} alAlternar={alternarAsiento} />
                )}
                {paso === 4 && <Pago total={total} alPagar={pagar} />}
                {paso === 5 && (
                    <Confirmacion
                        pelicula={pelicula}
                        cine={cine}
                        fecha={fecha}
                        funcion={funcion}
                        asientos={asientos}
                        total={total}
                        codigo={codigo}
                        alVolver={alDulceria}
                    />
                )}

                {paso < 5 && (
                    <ResumenCompra
                        cine={cine}
                        fecha={fecha}
                        funcion={funcion}
                        totalEntradas={totalEntradas}
                        asientos={asientos}
                        total={total}
                        mostrarBoton={paso < 4}
                        textoBoton={textosBoton[paso]}
                        botonActivo={puedeContinuar}
                        alContinuar={() => setPaso(paso + 1)}
                    />
                )}
            </div>
        </div>
    );
}

export default PaginaCompra;
