import { useState } from 'react';
import './cabecera.css';

const cines = {
    Lima: [
        'Cineplanet Alcázar',
        'Cineplanet Brasil',
        'Cineplanet Canto Grande',
        'Cineplanet Centro Cívico',
        'Cineplanet Centro Jr. de la Unión',
        'Cineplanet Comas',
        'Cineplanet El Polo',
        'Cineplanet Guardia Civil',
        'Cineplanet La Molina',
        'Cineplanet La Molina Cenco',
        'Cineplanet Lurín',
        'Cineplanet Mall del Sur',
        'Cineplanet Norte',
        'Cineplanet Parque La Molina',
        'Cineplanet Plaza Santa Catalina',
        'Cineplanet Primavera',
        'Cineplanet Pro',
        'Cineplanet Puruchuco',
        'Cineplanet Risso',
        'Cineplanet Salaverry',
        'Cineplanet San Borja',
        'Cineplanet San Juan de Lurigancho',
        'Cineplanet San Miguel',
        'Cineplanet Santa Clara',
        'Cineplanet Santa Clara Qhatu Plaza',
        'Cineplanet Villa El Salvador',
        'Cineplanet Villa María del Triunfo'
    ],
    Callao: [
        'Cineplanet Ventanilla'
    ],
    Arequipa: [
        'Cineplanet Arequipa Mall Plaza',
        'Cineplanet Arequipa Paseo Central',
        'Cineplanet Arequipa Real Plaza'
    ],
    Cajamarca: [
        'Cineplanet Cajamarca'
    ],
    Chiclayo: [
        'Cineplanet Chiclayo Mall Aventura',
        'Cineplanet Chiclayo Real Plaza'
    ],
    Cusco: [
        'Cineplanet Cusco'
    ],
    Huancayo: [
        'Cineplanet Huancayo Real Plaza'
    ],
    Huánuco: [
        'Cineplanet Huánuco Real Plaza'
    ],
    Juliaca: [
        'Cineplanet Juliaca'
    ],
    Piura: [
        'Cineplanet Piura',
        'Cineplanet Piura Real Plaza'
    ],
    Pucallpa: [
        'Cineplanet Pucallpa'
    ],
    Puno: [
        'Cineplanet Puno'
    ],
    Tacna: [
        'Cineplanet Tacna'
    ],
    Trujillo: [
        'Cineplanet Trujillo Centro'
    ]
};

function Cabecera() {

    const [ciudad, setCiudad] = useState('Lima');
    const [cine, setCine] = useState(cines.Lima[0]);

    function cambiarCiudad(evento) {
        const nuevaCiudad = evento.target.value;

        setCiudad(nuevaCiudad);
        setCine(cines[nuevaCiudad][0]);
    }

    return (
        <>
            <header className="cabecera">

                <div className="logo">
                    <img
                        className="logo-img"
                        src="/img/icons/logo.svg"
                        alt="Cineplanet"
                    />
                    <span>Cineplanet</span>
                </div>

                <nav className="navegacion">

                    <select
                        aria-label="Ciudad"
                        value={ciudad}
                        onChange={cambiarCiudad}
                    >
                        {Object.keys(cines).map((nombreCiudad) => (
                            <option
                                key={nombreCiudad}
                                value={nombreCiudad}
                            >
                                {nombreCiudad}
                            </option>
                        ))}
                    </select>

                    <select
                        aria-label="Cine"
                        value={cine}
                        onChange={(evento) => setCine(evento.target.value)}
                    >
                        {cines[ciudad].map((nombreCine) => (
                            <option
                                key={nombreCine}
                                value={nombreCine}
                            >
                                {nombreCine}
                            </option>
                        ))}
                    </select>

                    <input
                        type="search"
                        placeholder="Buscar películas, estrenos..."
                        aria-label="Buscar películas"
                    />

                    <a href="#promociones">Promociones</a>

                    <a href="#club">Club Cineplanet</a>

                    <button className="btn-sesion">
                        Iniciar sesión
                    </button>

                </nav>

            </header>

            <span className="linea"></span>
        </>
    );
}

export default Cabecera;