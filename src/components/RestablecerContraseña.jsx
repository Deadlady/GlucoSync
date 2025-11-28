import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Formularios.css';
import { FaLock } from 'react-icons/fa';

const RestablecerContraseña = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [nuevaContraseña, setNuevaContraseña] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (nuevaContraseña.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }
    setError('');
    try {
      const res = await fetch(`http://localhost:5000/api/auth/restablecer/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nuevaContraseña })
      });
      const data = await res.json();
      setMensaje(data.mensaje || data.error);
      setExito(data.mensaje && !data.error); // ✅ Marca éxito si hay mensaje sin error
    } catch (err) {
      setMensaje('Error al restablecer contraseña');
    }
  };

  return (
    <div className="form-card">
      <h2><FaLock /> Restablecer contraseña</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="Nueva contraseña"
          value={nuevaContraseña}
          onChange={(e) => setNuevaContraseña(e.target.value)}
          className={error ? 'input-error' : ''}
        />
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Actualizar</button>
      </form>
      <p>{mensaje}</p>

      {exito && (
        <button className="volver-btn" onClick={() => navigate('/')}>
          🏠 Volver al inicio
        </button>
      )}
    </div>
  );
};

export default RestablecerContraseña;