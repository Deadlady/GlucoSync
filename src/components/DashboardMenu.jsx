import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DashboardMenu.css';

function DashboardMenu({ visible, onClose }) {
  const [usuario, setUsuario] = useState(null); // ← inicializa como null
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [avatarLoaded, setAvatarLoaded] = useState(false);
  

  useEffect(() => {
  const stored = localStorage.getItem('usuario');
  if (stored) {
    setUsuario(JSON.parse(stored));
  } else {
    // Fallback temporal para desarrollo
    setUsuario({
      nombre: 'Invitado',
      avatar: '/uploads/default.jpg'
    });
  }
}, []);


  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  };

  // 👇 Agrega este log justo aquí
  console.log('DashboardMenu visible:', visible);


  if (!usuario) return null; // ← evita renderizar si no hay usuario
  const avatarUrl = usuario.avatar?.startsWith('/uploads/')
  ? `http://localhost:5000${usuario.avatar}`
  : usuario.avatar || 'http://localhost:5000/uploads/default.jpg';
  
const esAdmin = usuario?.rol === 'admin';

  return (
    <div className={`dashboard-menu ${visible ? 'visible' : ''}`}>
      <button className="close-btn" onClick={onClose}>✖</button>


      

   {usuario && (
  <div className="saludo-usuario">
    <h2>¡Hola, {usuario.nombre}!</h2>
    <p>Bienvenido al dashboard 👋</p>
  </div>
)}

<div className="perfil-usuario">
        <div className="avatar-nombre" onClick={() => setMenuAbierto(!menuAbierto)}>
         <img
  src={avatarUrl}
  alt="Avatar"
  className={`avatar ${avatarLoaded ? 'avatar-loaded' : ''}`}
  onLoad={() => setAvatarLoaded(true)}
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = 'http://localhost:5000/uploads/default.jpg';
  }}
/>

        </div>

        {menuAbierto && (
          <div className="menu-config">
            <button onClick={() => window.location.href = '/perfil'}>⚙ Editar perfil</button>
            <button onClick={cerrarSesion}>🔒 Cerrar sesión</button>
          </div>
        )}
      </div>

      <nav>
        {esAdmin && (
  <Link to="/admin/productos" className="admin-link">
    📦 Gestión de Productos
  </Link>
)}
        <Link to="/">🏠 Inicio</Link>
        <Link to="/registro">📝 Registro</Link>
        <Link to="/login">🔐 Login</Link>
        <Link to="/admin/catalogo" className="dashboard-link">
  🛍️ Catálogo de Productos
</Link>

        <Link to="/reportes">📊 Reportes</Link>
        <Link to="/buzon">📬 Buzón</Link>
        <Link to="/ayuda">🛟 Ayuda</Link>
        <Link to="/chat">💬 Chat</Link>
      </nav>

      
      
    </div>
  );
}

export default DashboardMenu;

