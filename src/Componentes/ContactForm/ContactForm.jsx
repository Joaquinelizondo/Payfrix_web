import "./index.css";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

function ContactForm() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_o50hsep",        // ✅ TU Service ID
        "template_85s82jo",       // ✅ TU Template ID
        formRef.current,
        "sL-vZ58G864feop4n"         // 🔴 REEMPLAZAR por tu Public Key
      )
      .then(() => {
        setSent(true);
        formRef.current.reset();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        alert("Error al enviar el mensaje. Probá nuevamente.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section className="contact" id="contacto">
      <div className="container">
        <div className="contact-card">
          <h2>Contactanos</h2>

          <p>
            Dejanos tus datos y te mostramos cómo Payfrix puede ayudarte
            a controlar mejor tus finanzas.
          </p>

          {sent ? (
            <p style={{ textAlign: "center", color: "#ffb000", fontWeight: 600 }}>
              ¡Mensaje enviado! Te contactamos en breve 🚀
            </p>
          ) : (
            <form ref={formRef} className="form" onSubmit={sendEmail}>
              <div className="form-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Nombre"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                />
              </div>

              <input
                type="text"
                name="company"
                placeholder="Empresa (opcional)"
              />

              <textarea
                name="message"
                placeholder="Contanos qué necesitás..."
                rows="4"
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Enviando..." : "Quiero más información"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
