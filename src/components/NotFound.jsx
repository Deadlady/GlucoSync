import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Uy... esta página no existe 😕</p>
      <Link to="/" className="back-home">Volver al inicio</Link>
    </div>
  );
}

export default NotFound;