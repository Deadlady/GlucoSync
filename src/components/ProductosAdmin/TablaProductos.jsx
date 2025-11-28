import './TablaProductos.css';
import { useState } from 'react';
import { motion } from 'framer-motion';
import FilaEditable from './FilaEditable';

export default function TablaProductos({ productos, onProductoEditado, onEliminar }) {
  const [editandoId, setEditandoId] = useState(null);

  const handleSave = (actualizado) => {
    setEditandoId(null);
    onProductoEditado(actualizado);
  };

  return (
    <div className="tabla-container">
      <h2 className="tabla-titulo">📦 Gestión de Productos</h2>
      <table className="tabla-productos">
        <thead>
          <tr>
            <th className="tabla-th">Nombre</th>
            <th className="tabla-th">Precio</th>
            <th className="tabla-th">Stock</th>
            <th className="tabla-th">Estado</th>
            <th className="tabla-th">Imagen</th>
            <th className="tabla-th">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.length === 0 ? (
            <tr>
              <td colSpan="6" className="tabla-vacia-mensaje">
                No hay productos disponibles.
              </td>
            </tr>
          ) : (
            productos.map((p) =>
              !p || !p.id ? null : (
                editandoId === p.id ? (
                  <FilaEditable
                    key={p.id}
                    producto={p}
                    onCancel={() => setEditandoId(null)}
                    onSave={handleSave}
                  />
                ) : (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="tabla-fila"
                  >
                    <td className="tabla-td">{p.nombre || 'Sin nombre'}</td>
                    <td className="tabla-td">${Number(p.precio || 0).toFixed(2)}</td>
                    <td className="tabla-td">{p.stock ?? '—'}</td>
                    <td className="tabla-td">
                      <span className={p.activo ? 'status-activo' : 'status-inactivo'}>
                        {p.activo ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className="tabla-td">
                      {p.imagen ? (
                        <img
                          src={`http://localhost:5000/uploads/${p.imagen}`}
                          alt={p.nombre}
                          className="imagen-miniatura"
                        />
                      ) : (
                        <span className="text-gray-400 text-sm">Sin imagen</span>
                      )}
                    </td>
                    <td className="tabla-td acciones-cell">
                      <button
                        onClick={() => setEditandoId(p.id)}
                        className="btn-accion btn-editar"
                        title="Editar producto"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => onEliminar(p.id)}
                        className="btn-accion btn-eliminar"
                        title="Eliminar producto"
                      >
                        Eliminar
                      </button>
                    </td>
                  </motion.tr>
                )
              )
            )
          )}
        </tbody>
      </table>
    </div>
  );
}