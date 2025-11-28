import React from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Logo flotante */}
      <img
        src="/img/logo-glucosync.png"
        alt="Logo GlucoSync"
        className="logo-flotante"
      />

      {/* Hero visual con partículas */}
      <div className="hero">
        <img src="/img/fondo-hero.jpg" alt="Fondo Hero" className="hero-bg" />

        {/* Partículas animadas */}
        <div className="particles">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Contenido del hero */}
        <div className="hero-content">
          <h1 className="hero-title">
            Bienvenido a <span className="marca">GlucoSync</span>
          </h1>
          <p className="hero-subtitle">
            Tu aliado en el monitoreo y control de la diabetes
          </p>
        </div>
      </div>

      {/* ¿Quiénes somos? */}
      <section className="fade-in">
        <h2>¿Quiénes somos?</h2>
        <p>
          GlucoSync es una plataforma médica especializada en productos para el control de la glucosa.
          Nuestra misión es facilitar el acceso a herramientas confiables, seguras y accesibles para pacientes y profesionales.
        </p>
      </section>

      {/* ¿Qué hacemos? */}
      <section className="slide-up">
        <h2>¿Qué hacemos?</h2>
        <p>
          Ofrecemos soluciones digitales para la gestión de productos médicos, pagos seguros, historial de compras y soporte personalizado.
        </p>
      </section>

      {/* Ventajas */}
      <section className="zoom-in ventajas">
        <h2>¿Por qué elegir GlucoSync?</h2>
        <ul>
          <li>Monitoreo continuo de glucosa</li>
          <li>Acceso rápido y seguro</li>
          <li>Interfaz amigable</li>
          <li>Atención al cliente 24/7</li>
        </ul>
      </section>

      {/* CTA final */}
      <section className="cta-final">
        <h2>¿Necesitas ayuda inmediata?</h2>
        <p>No dudes en ponerte en contacto con nuestro equipo especializado.</p>
        <button className="pulse-button" onClick={() => navigate('/ayuda')}>
          Habla con un asesor
        </button>
      </section>

      {/* Footer institucional */}
      <footer className="footer">
        <div className="footer-content">
          <p>GlucoSync © 2025. Todos los derechos reservados.</p>
          <p>Las tiras reactivas son de uso fuera del cuerpo. Consulta a tu médico.</p>
          <p>
            📞 Tel: 55 1234 5678 | 💬 WhatsApp: 55 9876 5432 | ✉️ contacto@glucosync.mx
          </p>
          <div className="footer-links">
            <a href="/privacidad">Aviso de Privacidad</a> | 
            <a href="/terminos">Términos y Condiciones</a> | 
            <a href="/cookies">Política de Cookies</a>
          </div>
          <div className="footer-social">
            <span>Mantente conectado:</span>
            <a href="https://facebook.com">Facebook</a> | 
            <a href="https://twitter.com">Twitter</a> | 
            <a href="https://youtube.com">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;