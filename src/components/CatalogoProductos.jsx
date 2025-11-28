import { useEffect, useState } from 'react';
import axios from 'axios';

export default function CatalogoProductos({ onAgregarAlCarrito }) {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/productos/productos-mysql')
      .then(res => setProductos(res.data))
      .catch(err => console.error('❌ Error al cargar productos:', err));
  }, []);

  return (
    <div className="catalogo-grid">
      {productos.map((p) => (
        <div key={p.id} className="producto-card">
          <img src={p.imagen} alt={p.nombre} className="producto-img" />
          <h3>{p.nombre}</h3>
          <p>{p.descripcion}</p>
          <p><strong>${Number(p.precio).toFixed(2)}</strong></p>
          <button onClick={() => onAgregarAlCarrito(p)} className="btn-agregar">
            Agregar al carrito
          </button>
        </div>
      ))}
    </div>
  );
}