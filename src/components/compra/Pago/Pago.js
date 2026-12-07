import { useState } from "react";
import "./Pago.css";

function Pago({ total, correo, alCambiarCorreo, alPagar }) {
    const [numero, setNumero] = useState("");
    const [nombre, setNombre] = useState("");
    const [vencimiento, setVencimiento] = useState("");
    const [cvv, setCvv] = useState("");
    const [error, setError] = useState("");

    function enviar(e) {
        e.preventDefault();

        if (
            !numero.trim() ||
            !nombre.trim() ||
            !vencimiento.trim() ||
            !cvv.trim() ||
            !/\S+@\S+\.\S+/.test(correo)
        ) {
            setError("Completa los datos de tarjeta y escribe un correo válido.");
            return;
        }

        setError("");
        alPagar();
    }

    return (
        <section className="pago">
            <h2>Datos y pago</h2>
            <p className="pago-aviso">Pago simulado: no se cobra nada.</p>

            <form className="pago-formulario" onSubmit={enviar}>
                <label>
                    Correo electrónico
                    <input
                        type="email"
                        value={correo}
                        onChange={(e) => alCambiarCorreo(e.target.value)}
                        placeholder="tu@correo.com"
                    />
                </label>

                <label>
                    Número de tarjeta
                    <input
                        value={numero}
                        maxLength={19}
                        placeholder="1234 5678 9012 3456"
                        onChange={(e) => setNumero(e.target.value)}
                    />
                </label>

                <label>
                    Nombre en la tarjeta
                    <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
                </label>

                <div className="pago-doble">
                    <label>
                        Vencimiento
                        <input
                            value={vencimiento}
                            maxLength={5}
                            placeholder="MM/AA"
                            onChange={(e) => setVencimiento(e.target.value)}
                        />
                    </label>

                    <label>
                        CVV
                        <input
                            value={cvv}
                            maxLength={4}
                            placeholder="123"
                            onChange={(e) => setCvv(e.target.value)}
                        />
                    </label>
                </div>

                {error !== "" && <p className="pago-error">{error}</p>}

                <button type="submit" className="pago-boton">
                    Pagar S/ {total.toFixed(2)}
                </button>
            </form>
        </section>
    );
}

export default Pago;
