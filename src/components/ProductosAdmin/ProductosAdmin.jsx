import { useEffect, useState } from 'react';
import axios from 'axios';
import TablaProductos from './TablaProductos';
import FormularioProducto from './FormularioProducto';
import { motion } from 'framer-motion';

export default function ProductosAdmin() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState('');
  const [error, setError] = useState(null); // ✅ Nuevo estado para errores

  const cargarProductos = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/productos/productos-mysql', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProductos(res.data);
    } catch (err) {
      console.error('❌ Error al cargar productos:', err);
      setError('No se pudieron cargar los productos.'); // ✅ Mensaje visual
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleProductoCreado = (nuevoProducto) => {
    setProductos((prev) => [...prev, nuevoProducto]);
  };

  const handleProductoEditado = (actualizado) => {
    setProductos((prev) =>
      prev.map((p) => (p.id === actualizado.id ? actualizado : p))
    );
  };

  const handleEliminar = async (id) => {
    const confirmar = window.confirm('¿Estás seguro de que deseas eliminar este producto?');
    if (!confirmar) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/admin/productos-mysql/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProductos((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('❌ Error al eliminar producto:', err);
      alert('No se pudo eliminar el producto.');
    }
  };

  const productosFiltrados = productos.filter(
    (p) =>
      typeof p.nombre === 'string' &&
      p.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <FormularioProducto onProductoCreado={handleProductoCreado} />

      <div className="max-w-4xl mx-auto">
        <input
          type="text"
          placeholder="Buscar por nombre"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="border px-3 py-2 rounded w-full mb-4"
        />
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Cargando productos...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : productosFiltrados.length === 0 ? (
        <p className="text-center text-gray-400">No hay productos disponibles.</p>
      ) : (
        <TablaProductos
          productos={productosFiltrados}
          onProductoEditado={handleProductoEditado}
          onEliminar={handleEliminar}
        />
      )}
    </motion.div>
  );
}