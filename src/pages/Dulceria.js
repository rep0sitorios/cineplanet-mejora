import ControladorDulceria from "../components/dulceria/Controlador/Controlador";

function Dulceria({ ciudad, cine, onFinish }) {
    return (
        <ControladorDulceria ciudad={ciudad} cine={cine} onFinish={onFinish} />
    );
}

export default Dulceria;
