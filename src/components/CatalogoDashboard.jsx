import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './CatalogoDashboard.css';

export default function CatalogoDashboard() {
  const [productos, setProductos] = useState([]);
  const [filtroPrecio, setFiltroPrecio] = useState('');
  const [filtroStock, setFiltroStock] = useState('');
  const [filtroActivo, setFiltroActivo] = useState('todos');

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/productos/productos-mysql')
      .then((res) => setProductos(res.data))
      .catch((err) => console.error('❌ Error al cargar productos:', err));
  }, []);

  const productosFiltrados = productos.filter((p) => {
    const cumplePrecio = filtroPrecio ? Number(p.precio) <= Number(filtroPrecio) : true;
    const cumpleStock = filtroStock ? Number(p.stock) >= Number(filtroStock) : true;
    const cumpleActivo =
      filtroActivo === 'todos'
        ? true
        : filtroActivo === 'activos'
        ? p.activo === 1 || p.activo === true
        : p.activo === 0 || p.activo === false;

    return cumplePrecio && cumpleStock && cumpleActivo;
  });

  return (
    <div className="catalogo-dashboard fade-in">
      <h2 className="dashboard-titulo">🛍️ Catálogo de Productos</h2>

      <div className="filtros">
        <input
          type="number"
          placeholder="Precio máximo"
          value={filtroPrecio}
          onChange={(e) => setFiltroPrecio(e.target.value)}
        />
        <input
          type="number"
          placeholder="Stock mínimo"
          value={filtroStock}
          onChange={(e) => setFiltroStock(e.target.value)}
        />
        <select value={filtroActivo} onChange={(e) => setFiltroActivo(e.target.value)}>
          <option value="todos">Todos</option>
          <option value="activos">Activos</option>
          <option value="inactivos">Inactivos</option>
        </select>
      </div>

      <div className="catalogo-grid">
        {productosFiltrados.map((p) => (
          <div key={p.id} className="producto-card slide-up">
  <div className="producto-img-wrapper">
    <img src={p.imagen} alt={p.nombre} className="producto-img" />
  </div>
  <div className="producto-info">
    <h3 className="producto-nombre">{p.nombre}</h3>
    <p className="producto-descripcion">{p.descripcion}</p>
    <div className="producto-meta">
      <span className="producto-precio">${Number(p.precio).toFixed(2)}</span>
      <span className="producto-stock">Stock: {p.stock}</span>
    </div>
    <span className={`badge-estado ${p.activo ? 'activo' : 'inactivo'}`}>
      {p.activo ? '🟢 Activo' : '🔴 Inactivo'}
    </span>
    <Link to={`/producto/${p.id}`} className="btn-ver">
      🔍 Ver detalle
    </Link>
  </div>
</div>
        ))}
      </div>
    </div>
  );
}