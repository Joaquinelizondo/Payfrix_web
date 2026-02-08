import "./index.css";

function Features() {
  return (
    <section className="features" id="producto">
      <div className="container">

        <h2>Todo lo que necesitás para tus finanzas</h2>
        <p className="features-subtitle">
          Payfrix centraliza el control de tu dinero en una sola plataforma.
        </p>

        <div className="features-grid">

          <div className="feature-card">
            <h3>Control de gastos</h3>
            <p>
              Registrá y categorizá cada gasto fácilmente.
            </p>
          </div>

          <div className="feature-card">
            <h3>Presupuestos</h3>
            <p>
              Definí límites mensuales y evitá sorpresas.
            </p>
          </div>

          <div className="feature-card">
            <h3>Grupos</h3>
            <p>
              Dividí gastos con amigos, familia o equipos.
            </p>
          </div>

          <div className="feature-card">
            <h3>Reportes</h3>
            <p>
              Visualizá tu dinero con gráficos claros.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Features;
