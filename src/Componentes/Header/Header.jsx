import "./index.css";
import logo from "../../assets/payfrix2.png";

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">

        <div className="logo">
          <img src={logo} alt="Payfrix logo" />
        </div>

        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#producto">Producto</a>
          <a href="#soluciones">Soluciones</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <button className="cta">Personas</button>
      </div>
    </header>
  );
}

export default Header;
