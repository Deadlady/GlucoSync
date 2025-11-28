import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FormCard.css';
import './Formularios.css';

const Register = () => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [exito, setExito] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!nombre || !correo || !contraseña) {
      setMensaje('Todos los campos son obligatorios');
      setExito(false);
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email: correo, contraseña, rol: 'usuario' }),
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje(data.mensaje || 'Registro exitoso');
        localStorage.setItem('correoParaVerificar', correo);
        setExito(true);
        setTimeout(() => {
          navigate('/verificar');
        }, 2000);
      } else {
        setMensaje(data.error || 'Error desconocido');
        setExito(false);
      }
    } catch (err) {
      console.error('❌ Error de conexión:', err);
      setMensaje('Error al conectar con el servidor');
      setExito(false);
    }
  };

  return (
    <div className="register-page fade-in">
      <div className="register-card">
        <h2><span className="icono">🩺</span> Crea tu cuenta GlucoSync</h2>

        <form onSubmit={handleRegister}>
  <input
    type="text"
    placeholder="Nombre completo"
    value={nombre}
    onChange={(e) => setNombre(e.target.value)}
    className={nombre ? 'input-filled' : ''}
  />
  <input
    type="email"
    placeholder="Correo electrónico"
    value={correo}
    onChange={(e) => setCorreo(e.target.value)}
    className={correo ? 'input-filled' : ''}
  />
  <input
    type="password"
    placeholder="Contraseña"
    value={contraseña}
    onChange={(e) => setContraseña(e.target.value)}
    className={contraseña ? 'input-filled' : ''}
  />
  <button type="submit" className="pulse-button">Registrarse</button>
</form>
{mensaje && (
  <p className={`mensaje-registro ${exito ? 'exito' : 'error'}`}>
    {mensaje}
  </p>
)}

      </div>
    </div>
  );
};

export default Register;