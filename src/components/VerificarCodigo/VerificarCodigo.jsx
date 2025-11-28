import React, { useState } from 'react';
import './VerificarCodigo.css'; // Opcional si quieres estilos personalizados
import { useNavigate } from 'react-router-dom';

const VerificarCodigo = () => {
  const email = localStorage.getItem('correoParaVerificar');
  const [codigo, setCodigo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const handleVerificar = async (e) => {
    e.preventDefault();
    setCargando(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/verificar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, codigo })
      });
      const data = await res.json();
      setMensaje(data.mensaje || data.error);
      if (data.mensaje === '✅ Cuenta verificada correctamente') {
  localStorage.removeItem('correoParaVerificar');
  setTimeout(() => {
    navigate('/login');
  }, 2000);
}
    } catch (err) {
      setMensaje('Error al verificar el código');
    }
    setCargando(false);
  };

  return (
    <div className="form-card">
      <h2>🔐 Verificar cuenta</h2>
      <form onSubmit={handleVerificar}>
        <input
          type="text"
          placeholder="Código de verificación"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          required
        />
        <button type="submit" disabled={cargando}>
          {cargando ? 'Verificando...' : 'Verificar'}
        </button>
      </form>
      {mensaje && <p className="mensaje">{mensaje}</p>}
    </div>
  );
};

export default VerificarCodigo;