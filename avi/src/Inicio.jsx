import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Inicio() {
  const navigate = useNavigate();
  const [mostrarGato, setMostrarGato] = useState(false);

  function irRegistro() {
    navigate("/registro");
  }

  return (
    <div>
      {/* ================== HERO ================== */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Bienvenido a AVI</h1>
            <p className="hero-text">
              ¿Buscas estudiar alguno de los técnicos o tecnólogos que ofrece el SENA? <br />
              AVI te ayuda a evaluar tus talentos y habilidades para escoger el programa de formación más adecuado para ti.
            </p>
            <button className="cta-button" onClick={irRegistro}>
              Regístrate Ahora
            </button>
          </div>

          <div className="hero-image">
            <img src="/aprendices.jpg" alt="Aprendices SENA" className="hero-img" />
          </div>
        </div>
      </section>

      {/* ================== INFO ================== */}
      <section className="info-section">
        <div className="container">
          <h2 className="section-title">¿Cómo funciona AVI?</h2>

          <div className="info-grid">
            <div className="info-card">
              <div className="card-icon">📝</div>
              <h3>Realiza el Test</h3>
              <p>
                Responde preguntas sobre tus intereses, habilidades y preferencias profesionales.
              </p>
            </div>

            <div className="info-card">
              <div className="card-icon">🎯</div>
              <h3>Obtén Resultados</h3>
              <p>
                Recibe recomendaciones personalizadas de programas SENA que se ajusten a tu perfil.
              </p>
            </div>

            <div className="info-card">
              <div className="card-icon">🚀</div>
              <h3>Inicia tu Carrera</h3>
              <p>
                Encuentra información detallada sobre los programas y cómo aplicar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================== PROGRAMAS ================== */}
      <section className="programs-preview">
        <div className="container">
          <h2 className="section-title">Programas Destacados</h2>

          <div className="programs-grid">
            <div className="program-card">
              <h4>Desarrollo de Software</h4>
              <p>Aprende a crear aplicaciones y sistemas informáticos.</p>
            </div>

            <div className="program-card">
              <h4>Administración de Empresas</h4>
              <p>Desarrolla habilidades gerenciales y empresariales.</p>
            </div>

            <div className="program-card">
              <h4>Mecatrónica Industrial</h4>
              <p>Combina mecánica, electrónica y programación.</p>
            </div>

            <div className="program-card">
              <h4>Diseño Gráfico</h4>
              <p>Crea contenido visual y comunicación efectiva.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================== FOOTER ================== */}
<footer className="footer">
  <div className="container footer-container">

    {/* Columna 1 */}
<div className="footer-section">
  <a 
    href="http://localhost:5173/" 
    target="_blank" 
    rel="noopener noreferrer"
    className="footer-logo-link"
  >
    <h3 className="footer-logo">AVI</h3>
  </a>

  <p>
    AVI es una plataforma de orientación vocacional diseñada para ayudar
    a los aspirantes del SENA a descubrir sus talentos y elegir el programa
    de formación más adecuado.
  </p>
</div>

    {/* Columna 2 */}
    <div className="footer-section">
      <h4>Enlaces Rápidos</h4>
      <ul>
        <li><Link to="/registro" className="footer-link">Registro</Link></li>
        <li><Link to="/login" className="footer-link">Iniciar Sesión</Link></li>
        <li><Link to="/programas" className="footer-link">Programas</Link></li>
        <li><Link to="/mapa" className="footer-link">Mapa</Link></li>
      </ul>
    </div>

    {/* Columna 3 */}
    <div className="footer-section">
      <h4>Programas Destacados</h4>
      <ul>
        <li><Link to="/programas/actividad-fisica" className="footer-link">ACTIVIDAD FISICA</Link></li>
        <li><Link to="/programas/electricidad-industrial" className="footer-link">ELECTRICIDAD INDUSTRIAL</Link></li>
        <li><Link to="/programas/animacion-3d" className="footer-link">ANIMACION 3D</Link></li>
      </ul>
    </div>

    {/* Columna 4 */}
    <div className="footer-section">
      <h4>Contacto</h4>
      <p>
        <a href="mailto:contacto@avi.com" className="footer-link">
          📧 contacto@avi.com
        </a>
      </p>

      <p>
        <a 
          href="https://wa.me/573127079075"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          📱 +57 312 707 9075
        </a>
      </p>

      <p>
        <a 
          href="https://www.google.com/maps/place/Colombia"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          📍 Colombia
        </a>
      </p>
    </div>

    {/* Columna 5 - Mascota */}
    <div className="footer-section">
      <img 
        src="/logoAVI.png"
        alt="Mascota AVI"
        className="footer-mascot"
        onClick={() => setMostrarGato(true)}
      />
    </div>

  </div>

  {/* Parte inferior */}
  <div className="footer-bottom">
    <p>
      © {new Date().getFullYear()} AVI |
      <Link to="/privacidad" className="footer-link"> Política de Privacidad </Link> |
      <Link to="/terminos" className="footer-link"> Términos y Condiciones </Link>
    </p>
  </div>
</footer>

{/* ================== MODAL DEL GATO ================== */}
{mostrarGato && (
  <div className="modal-gato" onClick={() => setMostrarGato(false)}>
    <img 
      src="/logoAVI.png"
      alt="Gato AVI grande"
      className="gato-grande"
    />
  </div>
)}
    </div>
  );
}