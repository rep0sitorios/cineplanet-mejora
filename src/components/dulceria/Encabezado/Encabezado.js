import "./Encabezado.css";
function Encabezado({ paso }) {
    const labels = ["Dulcería", "Pago", "Listo"];
    return (
        <header className="dulceria-header">
            <div className="dulceria-logo">
                <img src="/img/icons/logo.svg" alt="" />
                <span>Cineplanet</span>
            </div>
            <div className="dulceria-pasos">
                {labels.map((label, i) => (
                    <span key={label} className={paso === i + 1 ? "activo" : ""}>
                        {i + 1} {label}
                    </span>
                ))}
            </div>
        </header>
    );
}
export default Encabezado;
