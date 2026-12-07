import { useState, useEffect } from "react";
import "./PaginaCompra.css";
import {
    tiposEntrada,
    maximoEntradas,
    generarFechas,
} from "../../../data/compra";
import { CATALOG } from "../../../data/dulceria";
import InfoPelicula from "../InfoPelicula/InfoPelicula";
import IndicadorPasos from "../IndicadorPasos/IndicadorPasos";
import SeleccionFuncion from "../SeleccionFuncion/SeleccionFuncion";
import SeleccionEntradas from "../SeleccionEntradas/SeleccionEntradas";
import SeleccionAsientos from "../SeleccionAsientos/SeleccionAsientos";
import Catalogo from "../../dulceria/Catalogo/Catalogo";
import Pago from "../Pago/Pago";
import Confirmacion from "../Confirmacion/Confirmacion";
import ResumenCompra from "../ResumenCompra/ResumenCompra";

const textosBoton = {
    1: "Elegir entradas",
    2: "Elegir asientos",
    3: "Elegir dulcería",
};

function PaginaCompra({
    pelicula,
    ciudadInicial = "Lima",
    cineInicial = "",
    alCambiarCiudad,
    alCambiarCine,
    alVolver,
}) {
    const [paso, setPaso] = useState(1);
    const [ciudad, setCiudad] = useState(ciudadInicial);
    const [cine, setCine] = useState(cineInicial);
    const [fecha, setFecha] = useState(generarFechas()[0]);
    const [funcion, setFuncion] = useState(null);
    const [entradas, setEntradas] = useState({
        general: 0,
        ninos: 0,
        mayores: 0,
    });
    const [asientos, setAsientos] = useState([]);
    const [carrito, setCarrito] = useState({});
    const [correo, setCorreo] = useState("");
    const [codigo, setCodigo] = useState("");

    const totalEntradas = tiposEntrada.reduce(
        (suma, tipo) => suma + entradas[tipo.id],
        0,
    );

    const total = tiposEntrada.reduce(
        (suma, tipo) => suma + entradas[tipo.id] * tipo.precio,
        0,
    );

    const totalDulceria = CATALOG.flatMap((seccion) => seccion.items).reduce(
        (suma, item) => suma + item.p * (carrito[item.id] || 0),
        0,
    );

    const totalFinal = total + totalDulceria;
    const productosDulceria = CATALOG
        .flatMap((seccion) => seccion.items)
        .filter((item) => (carrito[item.id] || 0) > 0);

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
        const nuevaCantidad = entradas[id] + cambio;

        if (nuevaCantidad < 0) return;
        if (cambio > 0 && totalEntradas >= maximoEntradas) return;

        setEntradas({
            ...entradas,
            [id]: nuevaCantidad,
        });
    }

    function alternarAsiento(id) {
        if (asientos.includes(id)) {
            setAsientos(asientos.filter((asiento) => asiento !== id));
        } else if (asientos.length < totalEntradas) {
            setAsientos([...asientos, id]);
        }
    }

    function cambiarCantidadDulceria(id, cantidad) {
        setCarrito((actual) => ({
            ...actual,
            [id]: Math.max(0, cantidad),
        }));
    }

    function pagar() {
        setCodigo("CP" + Math.floor(100000 + Math.random() * 900000));
        setPaso(6);
    }

    function retroceder() {
        if (paso === 1) {
            alVolver();
        } else {
            setPaso(paso - 1);
        }
    }

    let puedeContinuar = false;

    if (paso === 1) {
        puedeContinuar = cine !== "" && funcion !== null;
    }

    if (paso === 2) {
        puedeContinuar = totalEntradas > 0;
    }

    if (paso === 3) {
        puedeContinuar = asientos.length === totalEntradas;
    }

    return (
        <div className="pagina-compra">
            <InfoPelicula pelicula={pelicula} />

            <div className="compra-principal">
                {paso < 6 && (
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
                        alElegirCiudad={(nuevaCiudad, primerCine) => {
                            setCiudad(nuevaCiudad);
                            setCine(primerCine);
                            alCambiarCiudad(nuevaCiudad);
                            alCambiarCine(primerCine);
                        }}
                        alElegirCine={(nuevoCine) => {
                            setCine(nuevoCine);
                            alCambiarCine(nuevoCine);
                        }}
                        alElegirFecha={setFecha}
                        alElegirFuncion={setFuncion}
                    />
                )}

                {paso === 2 && (
                    <SeleccionEntradas
                        entradas={entradas}
                        totalEntradas={totalEntradas}
                        alCambiar={cambiarEntrada}
                    />
                )}

                {paso === 3 && (
                    <SeleccionAsientos
                        cantidad={totalEntradas}
                        asientos={asientos}
                        alAlternar={alternarAsiento}
                    />
                )}

                {paso === 4 && (
                    <>
                        <Catalogo
                            cart={carrito}
                            onQuantityChange={cambiarCantidadDulceria}
                        />

                        <footer className="dulceria-acciones">
                            <div className="dulceria-resumen">
                                <strong>Tu dulcería</strong>

                                <p>
                                    {productosDulceria.length > 0
                                        ? productosDulceria
                                            .map((item) => `${carrito[item.id]} × ${item.n}`)
                                            .join(" · ")
                                        : "No agregaste productos"}
                                </p>

                                <span>Subtotal dulcería: S/ {totalDulceria.toFixed(2)}</span>
                                <span>Total de la compra: S/ {totalFinal.toFixed(2)}</span>
                            </div>

                            <div className="dulceria-acciones-botones">
                                <button
                                    type="button"
                                    className="dulceria-continuar"
                                    onClick={() => setPaso(5)}
                                >
                                    Continuar al pago
                                </button>
                            </div>
                        </footer>
                    </>
                )}

                {paso === 5 && (
                    <Pago
                        total={totalFinal}
                        correo={correo}
                        alCambiarCorreo={setCorreo}
                        alPagar={pagar}
                    />
                )}

                {paso === 6 && (
                    <Confirmacion
                        pelicula={pelicula}
                        cine={cine}
                        fecha={fecha}
                        funcion={funcion}
                        asientos={asientos}
                        total={totalFinal}
                        correo={correo}
                        codigo={codigo}
                        alVolver={alVolver}
                    />
                )}

                {paso <= 3 && (
                    <ResumenCompra
                        cine={cine}
                        fecha={fecha}
                        funcion={funcion}
                        totalEntradas={totalEntradas}
                        asientos={asientos}
                        total={total}
                        mostrarBoton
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
