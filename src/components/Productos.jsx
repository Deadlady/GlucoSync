import { useState, useEffect } from 'react';
import './Productos.css'; // opcional para estilos

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ nombre: '', descripcion: '', precio: '' });
  const [editando, setEditando] = useState(null);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/productos')
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error('Error al obtener productos:', err));
  }, []);

  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/productos/${id}`, { method: 'DELETE' });
    setProductos(productos.filter((p) => p._id !== id));
  };

  const handleEdit = (producto) => {
    setForm({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
    });
    setEditando(producto._id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editando) {
      await fetch(`http://localhost:5000/api/productos/${editando}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setProductos(
        productos.map((p) => (p._id === editando ? { ...p, ...form } : p))
      );
    } else {
      const res = await fetch('http://localhost:5000/api/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const nuevoProducto = await res.json();
      setProductos([...productos, nuevoProducto]);
    }

    setForm({ nombre: '', descripcion: '', precio: '' });
    setEditando(null);
  };

  return (
    <div className="productos-container">
      <h2>Gestión de Productos</h2>

      <form onSubmit={handleSubmit} className="producto-form">
        <input
          type="text"
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Precio"
          value={form.precio}
          onChange={(e) => setForm({ ...form, precio: e.target.value })}
          required
        />
        <button type="submit">
          {editando ? 'Actualizar' : 'Agregar'}
        </button>
      </form>

      <input
        type="text"
        placeholder="Buscar producto..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="buscador"
      />

      <div className="productos-grid">
        {productosFiltrados.map((p) => (
          <div key={p._id} className="producto-card">
            <h3>{p.nombre}</h3>
            <p>{p.descripcion}</p>
            <p><strong>${p.precio}</strong></p>
            <button onClick={() => handleEdit(p)}>✏️ Editar</button>
            <button onClick={() => handleDelete(p._id)}>🗑️ Eliminar</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Productos;