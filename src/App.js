import React from "react";
import "./App.css";

import Inicio from "./pages/Inicio";
import Compra from "./pages/Compra";
import Dulceria from "./pages/Dulceria";
import { useState } from "react";

function App() {
    const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
    const [ciudad, setCiudad] = useState("Lima");
    const [cine, setCine] = useState("Cineplanet La Molina Cenco");
    const [pantallaDulceria, setPantallaDulceria] = useState(false);

    function volverAlInicio() {
        setPeliculaSeleccionada(null);
    }

    return (
        <div className="app">
            {pantallaDulceria ? (
                <Dulceria
                    ciudad={ciudad}
                    cine={cine}
                    onFinish={() => {
                        setPantallaDulceria(false);
                        volverAlInicio();
                    }}
                />
            ) : peliculaSeleccionada ? (
                <Compra
                    pelicula={peliculaSeleccionada}
                    ciudad={ciudad}
                    cine={cine}
                    alCambiarCiudad={setCiudad}
                    alCambiarCine={setCine}
                    alDulceria={() => setPantallaDulceria(true)}
                    alVolver={volverAlInicio}
                />
            ) : (
                <Inicio
                    ciudad={ciudad}
                    cine={cine}
                    alCambiarCiudad={setCiudad}
                    alCambiarCine={setCine}
                    alComprar={setPeliculaSeleccionada}
                />
            )}
        </div>
    );
}

export default App;
