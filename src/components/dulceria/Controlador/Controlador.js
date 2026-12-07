import { useMemo, useState } from "react";
import { CATALOG } from "../../../data/dulceria";
import Encabezado from "../Encabezado/Encabezado";
import Catalogo from "../Catalogo/Catalogo";
import Pago from "../Pago/Pago";
import Confirmacion from "../Confirmacion/Confirmacion";
import ResumenPedido from "../ResumenPedido/ResumenPedido";
import "./Controlador.css";

function Controlador({ ciudad, cine, onFinish }) {
    const [paso, setPaso] = useState(1);
    const [carrito, setCarrito] = useState({});
    const [form, setForm] = useState({ name: "", email: "" });
    const items = useMemo(
        () =>
            CATALOG.flatMap((section) => section.items)
                .filter((item) => carrito[item.id])
                .map((item) => ({ ...item, qty: carrito[item.id] })),
        [carrito],
    );
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const total = items.reduce((sum, item) => sum + item.qty * item.p, 0);
    const canPay = Boolean(
        ciudad &&
        cine &&
        form.name.trim() &&
        /\S+@\S+\.\S+/.test(form.email) &&
        count > 0,
    );
    const updateQuantity = (id, quantity) =>
        setCarrito((current) => {
            const next = { ...current };
            if (quantity > 0) next[id] = quantity;
            else delete next[id];
            return next;
        });
    const go = (nextStep) => {
        setPaso(nextStep);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <div className="pagina-dulceria">
            <Encabezado paso={paso} />
            <main className="dulceria-contenido">
                {paso === 1 && (
                    <Catalogo cart={carrito} onQuantityChange={updateQuantity} />
                )}
                {paso === 2 && (
                    <Pago
                        items={items}
                        total={total}
                        ciudad={ciudad}
                        cine={cine}
                        form={form}
                        onChange={setForm}
                    />
                )}
                {paso === 3 && (
                    <Confirmacion
                        ciudad={ciudad}
                        cine={cine}
                        total={total}
                        onFinish={onFinish}
                    />
                )}
            </main>
            {paso < 3 && (
                <ResumenPedido
                    count={count}
                    total={total}
                    paso={paso}
                    canPay={canPay}
                    onBack={() => go(1)}
                    onContinue={() => go(count ? 2 : 3)}
                    onPay={() => go(3)}
                />
            )}
        </div>
    );
}

export default Controlador;
