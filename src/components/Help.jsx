import React, { useState } from 'react';
import './Help.css';

function Help() {
  const preguntas = [
    {
      pregunta: '📝 ¿Cómo registro una nueva cuenta?',
      respuesta:
        'Dirígete al menú de Registro y completa el formulario con tus datos personales. Una vez que hagas clic en "Registrarse", recibirás un correo de verificación para activar tu cuenta. Todos tus datos se almacenan de forma segura y confidencial.',
    },
    {
      pregunta: '📊 ¿Cómo visualizo mis reportes de glucosa?',
      respuesta:
        'Accede a la sección "Reportes" desde el menú principal. Allí encontrarás el reporte diario, semanal y el tiempo en rango. Cada informe incluye gráficos interactivos y métricas clave para ayudarte a monitorear tu salud.',
    },
    {
      pregunta: '🔐 ¿Cómo restablezco mi contraseña?',
      respuesta:
        'En la pantalla de inicio de sesión, haz clic en "¿Olvidaste tu contraseña?". Ingresa tu correo registrado y recibirás un enlace para restablecerla. El enlace es válido por 1 hora y garantiza un proceso seguro.',
    },
    {
      pregunta: '📦 ¿Dónde se guardan mis datos?',
      respuesta:
        'Tus datos se almacenan en servidores seguros y cumplen con estándares de protección. Solo tú tienes acceso a tu información, y puedes solicitar su eliminación en cualquier momento desde tu perfil.',
    },
    {
      pregunta: '📱 ¿Puedo usar la plataforma desde el celular?',
      respuesta:
        'Sí, PROXIMAMENTE, la plataforma de GlucoSync estará optimizado para dispositivos móviles. Puedes acceder desde tu app móvil y disfrutar de una experiencia fluida, rápida y segura.',
    },
  ];

  const [activo, setActivo] = useState(null);

  const toggle = (index) => {
    setActivo(activo === index ? null : index);
  };

  return (
    <div className="help-container">
      <h2>🛠️ Centro de Ayuda</h2>
      <p>¿Tienes dudas sobre cómo usar la plataforma? Aquí tienes respuestas claras, confiables y pensadas para ti:</p>

      <div className="faq-section">
        {preguntas.map((item, index) => (
          <div className="faq-card" key={index}>
            <button className="faq-question" onClick={() => toggle(index)}>
              {item.pregunta}
            </button>
            {activo === index && <div className="faq-answer">{item.respuesta}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Help;