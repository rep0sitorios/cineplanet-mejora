import { money } from "../Catalogo/Catalogo";
import "./ResumenPedido.css";
function ResumenPedido({
    count,
    total,
    paso,
    canPay,
    onBack,
    onContinue,
    onPay,
}) {
    return (
        <footer className="dulceria-barra">
            <span>
                {count} producto(s) · <strong>{money(total)}</strong>
            </span>
            <div>
                {paso === 2 && (
                    <button className="secundario" onClick={onBack}>
                        Volver
                    </button>
                )}
                {paso === 1 && (
                    <button onClick={onContinue}>
                        {count ? "Continuar al pago" : "Continuar sin dulcería"}
                    </button>
                )}
                {paso === 2 && (
                    <button disabled={!canPay} onClick={onPay}>
                        Pagar {money(total)}
                    </button>
                )}
            </div>
        </footer>
    );
}
export default ResumenPedido;
