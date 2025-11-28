import React, { useState, useEffect } from 'react';
import './Buzon.css';
import { FaPaperPlane, FaCommentDots } from 'react-icons/fa';

function Buzon() {
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [historial, setHistorial] = useState([]);

  useEffect(() => {
    const mensajesGuardados = JSON.parse(localStorage.getItem('mensajes')) || [];
    setHistorial(mensajesGuardados);
  }, []);

  const enviar = () => {
    if (mensaje.trim()) {
      const nuevo = { texto: mensaje, fecha: new Date().toLocaleString() };
      const actualizado = [...historial, nuevo];
      localStorage.setItem('mensajes', JSON.stringify(actualizado));
      setHistorial(actualizado);
      setMensaje('');
      setEnviado(true);
      setTimeout(() => setEnviado(false), 3000);
    }
  };

  return (
    <section className="buzon">
      <h2><FaCommentDots /> Buzón de Comentarios</h2>
      <p>Tu opinión es importante. Déjanos un mensaje y lo leeremos con gusto.</p>

      <textarea
        rows="5"
        placeholder="Escribe tu mensaje aquí..."
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
        className={mensaje.trim() === '' ? 'input-error' : ''}
      />

      <button onClick={enviar} className="enviar-btn">
        <FaPaperPlane /> Enviar mensaje
      </button>

      {enviado && <p className="confirmacion">✅ ¡Mensaje enviado correctamente!</p>}

      {historial.length > 0 && (
        <div className="historial">
          <h3>🕓 Mensajes enviados</h3>
          <ul>
            {historial.map((msg, index) => (
              <li key={index}>
                <span className="fecha">{msg.fecha}</span>
                <p className="texto">{msg.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default Buzon;