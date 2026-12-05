import React from 'react';
import './App.css';

import Cabecera from "./components/cabecera";
import Carrucel from "./components/carrucel";
import Cartelera from "./components/cartelera";
import ProximosEstrenos from "./components/proximosEstrenos";
import Promocion from "./components/promocion";
import ClubCineplanet from "./components/clubCineplanet";
import Footer from "./components/footer";

function App() {

    return (
        <div className="app">
            <Cabecera/>

            <main>
                <Carrucel/>
                {/* <Cartelera/>
                <ProximosEstrenos/>
                <Promocion/>
                <ClubCineplanet/> */}
            </main>

            {/* <Footer/> */}
        </div>
    );
}

export default App;