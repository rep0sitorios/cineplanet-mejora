import "./Promocion.css";
import { promocionPrincipal } from "../../../data/inicio";

function Promocion() {
    return (
        <section className="promocion-seccion" id="promociones">
            <div className="promocion">
                <div className="promocion-informacion">
                    <span className="promocion-etiqueta">PROMOCIÓN</span>

                    <h2>{promocionPrincipal.titulo}</h2>

                    <p>{promocionPrincipal.descripcion}</p>
                </div>

                <div className="promocion-precio">{promocionPrincipal.precio}</div>

                <img
                    className="promocion-imagen"
                    src={promocionPrincipal.imagen}
                    alt={promocionPrincipal.alt}
                />
            </div>
        </section>
    );
}

export default Promocion;
