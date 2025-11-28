import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Formularios.css'; // o crea un css específico si prefieres

function Verificar2FA() {
  const [codigo, setCodigo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const verificar = async () => {
    if (codigo.length !== 6) {
      setMensaje('El código debe tener 6 dígitos');
      return;
    }

    const usuario = JSON.parse(localStorage.getItem('usuario'));
    try {
      const res = await fetch('http://localhost:5000/api/auth/verificar-2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ _id: usuario._id, token: codigo })
      });

      const data = await res.json();
      if (data.success) {
        navigate('/'); // acceso completo
      } else {
        setMensaje('❌ Código inválido');
      }
    } catch (err) {
      setMensaje('Error al verificar código');
    }
  };

  return (
    <div className="form-card">
      <h2>Verificación en dos pasos</h2>
      <p>Ingresa el código temporal generado por tu app de autenticación.</p>

      <input
        type="text"
        placeholder="Código de 6 dígitos"
        value={codigo}
        onChange={(e) => setCodigo(e.target.value)}
      />
      <button onClick={verificar}>Verificar código</button>

      <p>{mensaje}</p>
    </div>
  );
}

export default Verificar2FA;