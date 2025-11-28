import React, { useState, useEffect } from 'react';
import './ChatSimulado.css';
import { motion } from 'framer-motion';

function ChatSimulado() {
  const [mensajes, setMensajes] = useState([]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');
  const [escribiendo, setEscribiendo] = useState(false);

  useEffect(() => {
    const historial = JSON.parse(localStorage.getItem('chat')) || [];
    setMensajes(historial);
  }, []);

  const respuestas = {
    hola: '¡Hola! Qué gusto saludarte 😊 ¿En qué puedo ayudarte hoy?',
    glucosa: 'Puedes consultar tus reportes en la sección "Informes de Glucosa" 📊',
    ayuda: 'Claro, visita el Centro de Ayuda o cuéntame tu duda 🛟',
    registro: 'Para crear tu cuenta, ve al menú "Registro" y sigue los pasos 📝',
    gracias: '¡Con gusto! Si necesitas algo más, aquí estoy 🙌',
    contraseña: 'Puedes restablecer tu contraseña desde la pantalla de inicio de sesión 🔐',
  };

  const aleatorias = [
    'Estoy aquí para ayudarte 😊',
    'Lo siento, aún estoy aprendiendo 🧠',
    '¿Podrías reformular esa pregunta? 🤔',
    'Puedes explorar el menú para más opciones 📋',
    'También puedes usar el buzón de comentarios 📨',
  ];

  const generarRespuesta = (texto) => {
    const msg = texto.toLowerCase();
    for (const clave in respuestas) {
      if (msg.includes(clave)) return respuestas[clave];
    }
    return aleatorias[Math.floor(Math.random() * aleatorias.length)];
  };

  const enviarMensaje = () => {
    if (!nuevoMensaje.trim()) return;

    const entrada = {
      texto: nuevoMensaje,
      autor: 'Tú',
      fecha: new Date().toLocaleTimeString(),
    };

    const nuevosMensajes = [...mensajes, entrada];
    setMensajes(nuevosMensajes);
    localStorage.setItem('chat', JSON.stringify(nuevosMensajes));
    setNuevoMensaje('');
    setEscribiendo(true);

    setTimeout(() => {
      const respuestaBot = {
        texto: generarRespuesta(nuevoMensaje),
        autor: 'Bot',
        fecha: new Date().toLocaleTimeString(),
      };

      const conBot = [...nuevosMensajes, respuestaBot];
      setMensajes(conBot);
      localStorage.setItem('chat', JSON.stringify(conBot));
      setEscribiendo(false);
    }, 1000);
  };

  const limpiarHistorial = () => {
    localStorage.removeItem('chat');
    setMensajes([]);
  };

  return (
    <div className="chat-page">
      <div className="chat-container">
        <h2>💬 Asistente Virtual</h2>
        <p className="chat-intro">Estoy aquí para ayudarte con tus dudas sobre GlucoSync. ¡Escríbeme lo que necesites!</p>

        <div className="chat-box">
          {mensajes.map((msg, i) => (
            <motion.div
              key={i}
              className={`burbuja ${msg.autor === 'Tú' ? 'usuario' : 'bot'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="texto">{msg.texto}</div>
              <div className="fecha">{msg.fecha}</div>
            </motion.div>
          ))}
          {escribiendo && <p className="escribiendo">Bot está escribiendo...</p>}
        </div>

        <div className="chat-input-group">
          <input
            type="text"
            value={nuevoMensaje}
            onChange={(e) => setNuevoMensaje(e.target.value)}
            placeholder="Escribe tu mensaje..."
          />
          <button onClick={enviarMensaje}>📨 Enviar</button>
          <button className="limpiar" onClick={limpiarHistorial}>🗑️ Limpiar historial</button>
        </div>
      </div>
    </div>
  );
}

export default ChatSimulado;