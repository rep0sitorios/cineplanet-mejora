import Cabecera from "../components/inicio/Cabecera/Cabecera";
import Carrucel from "../components/inicio/Carrusel/Carrusel";
import Cartelera from "../components/inicio/Cartelera/Cartelera";
import ProximosEstrenos from "../components/inicio/ProximosEstrenos/ProximosEstrenos";
import Promocion from "../components/inicio/Promocion/Promocion";
import ClubCineplanet from "../components/inicio/ClubCineplanet/ClubCineplanet";
import Footer from "../components/inicio/Footer/Footer";

function Inicio({ ciudad, cine, alCambiarCiudad, alCambiarCine, alComprar }) {
    return (
        <>
            <Cabecera
                ciudad={ciudad}
                cine={cine}
                alCambiarCiudad={alCambiarCiudad}
                alCambiarCine={alCambiarCine}
            />
            <main>
                <Carrucel onComprar={alComprar} />
                <Cartelera onComprar={alComprar} />
                <ProximosEstrenos />
                <Promocion />
                <ClubCineplanet />
            </main>
            <Footer />
        </>
    );
}

export default Inicio;
