import React from 'react';
import './Navbar.css';
import { useCarrito } from './CarritoContext';
import { Link } from 'react-router-dom';

function Navbar({ setMenuVisible }) {
  const { carrito } = useCarrito();
  return (
    <header className="navbar">
  <h1 className="logo">📊 GlucoSync</h1>

  <div className="navbar-actions">
    <Link to="/carrito" className="carrito-icono">
      <i className="fas fa-shopping-cart"></i>
      {carrito.length > 0 && (
        <span className="carrito-contador">{carrito.length}</span>
      )}
    </Link>

    <button className="menu-toggle" onClick={() => setMenuVisible(true)}>
      <i className="fas fa-bars"></i>
    </button>
  </div>
</header>
  );
}

export default Navbar;
