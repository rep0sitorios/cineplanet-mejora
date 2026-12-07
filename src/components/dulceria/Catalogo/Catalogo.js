import { CATALOG } from "../../../data/dulceria";
import "./Catalogo.css";
export const money = (n) => "S/ " + n.toFixed(2);
const images = {
    c1: "combo_pareja.png",
    c2: "combo_familiar.png",
    c3: "combo_hot_dog.png",
    c4: "combo_solo.png",
    p1: "cancha_pequeña.png",
    p2: "cancha_mediana.png",
    p3: "cancha_grande.png",
    b1: "gaseosa_mediana.png",
    b2: "gaseosa_grande.png",
    b3: "agua_mineral.png",
    b4: "cafe.png",
    d1: "chocolate.png",
    d2: "gomitas.png",
    d3: "nachos_con_queso.png",
    x1: "mantequilla_extra.png",
    x2: "salsa_de_queso.png",
};
function Catalogo({ cart, onQuantityChange }) {
    return (
        <div>
            <h1>Elige tu dulcería</h1>
            {CATALOG.map((s) => (
                <section className="dulceria-seccion" key={s.cat}>
                    <h2>
                        {s.cat}
                        {s.highlight && <span className="dulceria-badge">Más pedidos</span>}
                    </h2>
                    <div className="dulceria-grid">
                        {s.items.map((it) => (
                            <article
                                className={
                                    "dulceria-producto" + (s.highlight ? " destacado" : "")
                                }
                                key={it.id}
                            >
                                <img src={"/img/dulceria/" + images[it.id]} alt={it.n} />
                                <h3>{it.n}</h3>
                                <p>{it.d}</p>
                                <div className="dulceria-fila">
                                    <b>{money(it.p)}</b>
                                    <div className="dulceria-cantidad">
                                        <button
                                            disabled={!cart[it.id]}
                                            onClick={() =>
                                                onQuantityChange(it.id, (cart[it.id] || 0) - 1)
                                            }
                                            aria-label="Quitar"
                                        >
                                            −
                                        </button>
                                        <span>{cart[it.id] || 0}</span>
                                        <button
                                            onClick={() =>
                                                onQuantityChange(it.id, (cart[it.id] || 0) + 1)
                                            }
                                            aria-label="Agregar"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
export default Catalogo;
