import "./index.css";
import logo from "../../assets/payfrix2.png";

import {
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaTiktok
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-inner">

        {/* BRAND */}
        <div className="footer-brand">
          <img src={logo} alt="Payfrix logo" />
          <p>
            Plataforma para controlar gastos, presupuestos y movimientos
            financieros de forma simple.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <h4>Producto</h4>
          <a href="#inicio">Inicio</a>
          <a href="#producto">Producto</a>
          <a href="#soluciones">Soluciones</a>
          <a href="#contacto">Contacto</a>
        </div>

        {/* CONTACTO */}
        <div className="footer-links">
          <h4>Contacto</h4>

          <a href="mailto:contacto@payfrix.com">
            contacto@payfrix.com
          </a>

          <div className="socials">

            <a href="#" aria-label="LinkedIn">
              <FaLinkedin />
            </a>

            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="TikTok">
              <FaTiktok />
            </a>

          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Payfrix. Todos los derechos reservados.
      </div>

    </footer>
  );
}

export default Footer;
