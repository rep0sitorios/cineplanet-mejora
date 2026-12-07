import { money } from "../Catalogo/Catalogo";
import "./Pago.css";
function Pago({ items, total, ciudad, cine, form, onChange }) {
    const update = (k, v) => onChange((f) => ({ ...f, [k]: v }));
    return (
        <section>
            <h1>Datos y pago</h1>
            <div className="dulceria-panel">
                <h2>Lugar de recojo</h2>
                <p>
                    <strong>Ciudad:</strong> {ciudad}
                </p>
                <p>
                    <strong>Cine:</strong> {cine}
                </p>
            </div>
            <div className="dulceria-panel">
                <h2>Tus datos</h2>
                <div className="dulceria-campos">
                    <label>
                        Nombre completo
                        <input
                            value={form.name}
                            onChange={(e) => update("name", e.target.value)}
                        />
                    </label>
                    <label>
                        Correo
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => update("email", e.target.value)}
                        />
                    </label>
                </div>
            </div>
            <div className="dulceria-panel">
                <h2>Método de pago</h2>
                <p>
                    Prototipo: no se procesa ningún cobro ni se solicitan datos de
                    tarjeta.
                </p>
            </div>
            <div className="dulceria-panel">
                <h2>Resumen</h2>
                {items.map((it) => (
                    <div className="dulceria-linea" key={it.id}>
                        <span>
                            {it.qty} × {it.n}
                        </span>
                        <span>{money(it.qty * it.p)}</span>
                    </div>
                ))}
                <div className="dulceria-linea total">
                    <b>Total</b>
                    <b>{money(total)}</b>
                </div>
            </div>
        </section>
    );
}
export default Pago;
