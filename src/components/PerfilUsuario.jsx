import React, { useState, useEffect } from 'react';
import './PerfilUsuario.css';

function PerfilUsuario() {
  const [usuario, setUsuario] = useState({});
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('usuario');
    if (stored) setUsuario(JSON.parse(stored));
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  };

  return (
    <div className="perfil-usuario">
      <div className="avatar-nombre" onClick={() => setMenuAbierto(!menuAbierto)}>
        <img
          src={usuario.avatar || '/img/avatar-default.png'}
          alt="Avatar"
          className="avatar"
        />
        <span>{usuario.nombre}</span>
      </div>

      {menuAbierto && (
        <div className="menu-config">
          <button onClick={() => window.location.href = '/perfil'}>⚙️ Editar perfil</button>
          <button onClick={cerrarSesion}>🔒 Cerrar sesión</button>
        </div>
      )}
    </div>
  );
}

export default PerfilUsuario;