import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Formularios.css';
import { useGoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

const Login = () => {
  const [correo, setCorreo] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/usuarios/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: correo, password: contraseña })
      });

      const data = await res.json();
      if (data.error) {
        setMensaje(data.error);
      } else {
        const decoded = jwtDecode(data.token);
        localStorage.setItem('usuario', JSON.stringify({
          _id: data._id,
          nombre: data.nombre,
          correo: data.correo,
          avatar: data.avatar,
          rol: decoded.rol,
          secret2FA: data.secret2FA,
          activo2FA: data.activo2FA
        }));
        localStorage.setItem('token', data.token);

        if (data.activo2FA) {
          navigate('/verificar-2fa');
        } else {
          navigate('/admin/dashboard');
        }
      }
    } catch (err) {
      console.error('❌ Error al conectar con el servidor:', err);
      setMensaje('Error al conectar con el servidor');
    }
  };

  const loginGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v1/userinfo?alt=json', {
          headers: {
            Authorization: `Bearer ${tokenResponse.access_token}`
          }
        });

        const profile = await res.json();
        console.log('📤 Enviando perfil al backend:', profile);

        const backendRes = await fetch('http://localhost:5000/api/auth/google-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile })
        });

        const data = await backendRes.json();
        if (data.error) {
          setMensaje(data.error);
        } else {
          const decoded = jwtDecode(data.token);
          localStorage.setItem('usuario', JSON.stringify({
            _id: data._id,
            nombre: data.nombre,
            correo: data.correo,
            avatar: data.avatar,
            rol: decoded.rol,
            secret2FA: data.secret2FA,
            activo2FA: data.activo2FA
          }));
          localStorage.setItem('token', data.token);

          if (data.activo2FA) {
            navigate('/verificar-2fa');
          } else {
            navigate('/');
          }
        }
      } catch (err) {
        console.error('Error al obtener perfil de Google:', err);
        setMensaje('Error al iniciar sesión con Google');
      }
    },
    onError: () => {
      setMensaje('Error al iniciar sesión con Google');
    }
  });

  return (
    <div className="form-card">
      <h2><span className="icono">🔐</span> Inicia sesión</h2>
      <form onSubmit={handleSubmit}>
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

        <div className="forgot-password">
          <span className="link-text" onClick={() => navigate('/recuperar')}>
            ¿Olvidaste tu contraseña?
          </span>
        </div>

        <button type="submit" className="pulse-button">Iniciar sesión</button>
      </form>

      <div className="google-login">
  <p>O inicia sesión con:</p>
  <button onClick={() => loginGoogle()} className="google-btn">
    <img src="/img/google-icon.png" alt="Google" />
    <span>Continuar con Google</span>
  </button>
</div>

      {mensaje && (
        <p className={`mensaje-registro ${mensaje.includes('Error') ? 'error' : 'exito'}`}>
          {mensaje}
        </p>
      )}
    </div>
  );
};

export default Login;