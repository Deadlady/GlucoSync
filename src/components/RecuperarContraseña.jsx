import React, { useState } from 'react';
import './Formularios.css';
import { FaLifeRing } from 'react-icons/fa'; // ← ícono de ayuda

const RecuperarContraseña = () => {
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!correo.includes('@')) {
      setError('Correo inválido');
      return;
    }
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/solicitar-recuperacion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo })
      });
      const data = await res.json();
      setMensaje(data.mensaje || data.error);
    } catch (err) {
      setMensaje('Error al enviar solicitud');
    }
  };

  return (
    <div className="form-card">
      <h2><FaLifeRing /> Recuperar contraseña</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Ingresa tu correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className={error ? 'input-error' : ''}
        />
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Enviar enlace</button>
      </form>
      <p>{mensaje}</p>
    </div>
  );
};

export default RecuperarContraseña;