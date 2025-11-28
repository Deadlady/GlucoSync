import { useEffect, useState } from 'react';

const Productos = () => {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/productos')
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error('Error al obtener productos:', err));
  }, []);
 return (
    <div>
      <h2>Lista de Productos</h2>
      <ul>
        {productos.map((p) => (
          <li key={p._id}>
            <strong>{p.nombre}</strong> - ${p.precio}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Productos;