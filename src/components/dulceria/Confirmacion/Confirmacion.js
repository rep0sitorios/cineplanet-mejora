import { money } from "../Catalogo/Catalogo";
import "./Confirmacion.css";
function Confirmacion({ ciudad, cine, total, onFinish }) {
    return (
        <section className="dulceria-confirmacion">
            <div aria-hidden="true">✓</div>
            <h1>¡Pedido confirmado!</h1>
            <p>
                Recógelo en <strong>{cine}</strong> ({ciudad}).
            </p>
            <p>
                Total: <strong>{money(total)}</strong>
            </p>
            <button onClick={onFinish}>Volver al inicio</button>
        </section>
    );
}
export default Confirmacion;
