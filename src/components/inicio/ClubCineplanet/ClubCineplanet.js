import "./ClubCineplanet.css";

function ClubCineplanet() {
    return (
        <section className="club-seccion" id="club">
            <div className="club-cineplanet">
                <div className="club-informacion">
                    <span className="club-etiqueta">CLUB CINEPLANET</span>

                    <h2>Tu cine, con más beneficios</h2>

                    <p>Acumula puntos, recibe descuentos y disfruta más.</p>
                </div>

                <div className="club-beneficios">
                    <div className="club-beneficio">
                        <img src="/img/icons/beneficio-puntos.svg" alt="" />

                        <p>Acumula puntos</p>
                    </div>

                    <div className="club-beneficio">
                        <img src="/img/icons/beneficio-descuentos.svg" alt="" />

                        <p>Descuentos</p>
                    </div>
                </div>

                <button className="btn-club">Únete al Club</button>
            </div>
        </section>
    );
}

export default ClubCineplanet;
