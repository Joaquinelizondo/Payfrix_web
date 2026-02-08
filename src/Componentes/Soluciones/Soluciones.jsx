import "./index.css";

function Soluciones() {
  return (
    <section className="soluciones" id="soluciones">
      <div className="container">

        <h2>
          Soluciones diseñadas para cada tipo de usuario
        </h2>

        <p className="soluciones-subtitle">
          Payfrix se adapta a personas, grupos y empresas.
        </p>

        <div className="soluciones-grid">

          <div className="solucion-card">
            <span className="icon">👤</span>
            <h3>Personas</h3>
            <p>Organizá tu dinero personal fácilmente.</p>
            <ul>
              <li>Control de gastos</li>
              <li>Presupuestos mensuales</li>
              <li>Seguimiento en tiempo real</li>
            </ul>
          </div>

          <div className="solucion-card featured">
            <span className="icon">👥</span>
            <h3>Grupos</h3>
            <p>Compartí y dividí gastos sin fricción.</p>
            <ul>
              <li>División automática</li>
              <li>Balances claros</li>
              <li>Historial compartido</li>
            </ul>
          </div>

          <div className="solucion-card">
            <span className="icon">🏢</span>
            <h3>Empresas</h3>
            <p>Control financiero centralizado.</p>
            <ul>
              <li>Usuarios y permisos</li>
              <li>Reportes financieros</li>
              <li>Visibilidad total</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Soluciones;
