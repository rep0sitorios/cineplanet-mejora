import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-logo">
                <img src="/img/icons/logo.svg" alt="Logo Cineplanet" />

                <span>Cineplanet</span>
            </div>

            <nav className="footer-enlaces">
                <a href="#ayuda">Ayuda</a>

                <a href="#nosotros">Sobre Cineplanet</a>

                <a href="#club">Club Cineplanet</a>

                <a href="#redes">Síguenos</a>
            </nav>
        </footer>
    );
}

export default Footer;
