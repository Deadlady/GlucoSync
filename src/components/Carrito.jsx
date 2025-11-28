import React, { useState } from 'react';
import axios from 'axios';
import { useCarrito } from './CarritoContext';
import './Carrito.css';

export default function Carrito() {
  const { carrito, eliminarProducto, vaciarCarrito } = useCarrito();
  const [cargando, setCargando] = useState(false);

  const total = carrito.reduce((acc, p) => acc + Number(p.precio), 0);

  const finalizarCompra = async () => {
    setCargando(true);
    try {
      const res = await axios.post('http://localhost:5000/api/pagos/crear-sesion', { carrito });
      window.location.href = res.data.url;
    } catch (err) {
      console.error('❌ Error al redirigir a Stripe:', err);
      alert('Hubo un problema al iniciar el pago. Intenta de nuevo.');
      setCargando(false);
    }
  };

  return (
    <div className="carrito-container">
      <h2>🛒 Tu carrito</h2>

      {carrito.length === 0 ? (
        <p className="carrito-vacio">No hay productos en el carrito.</p>
      ) : (
        <>
          <ul className="carrito-lista">
            {carrito.map((p, i) => (
              <li key={i} className="carrito-item">
                <img src={p.imagen} alt={p.nombre} className="carrito-img" />
                <div className="carrito-info">
                  <h4>{p.nombre}</h4>
                  <p>${Number(p.precio).toFixed(2)}</p>
                </div>
                <button onClick={() => eliminarProducto(p.id)} className="carrito-eliminar">
                  ❌
                </button>
              </li>
            ))}
          </ul>

          <div className="carrito-total">
            <p><strong>Total:</strong> ${total.toFixed(2)}</p>
            <button onClick={vaciarCarrito} className="carrito-btn vaciar">
              Vaciar carrito
            </button>
            <button
              onClick={finalizarCompra}
              className={`carrito-btn comprar ${cargando ? 'cargando' : ''}`}
              disabled={cargando}
            >
              {cargando ? 'Procesando...' : 'Finalizar compra'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}