import { useEffect, useState } from 'react';
import FormularioProducto from './FormularioProducto';
import TablaProductos from './TablaProductos';
import { obtenerProductos } from './productosService';

export default function ProductosAdmin() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    obtenerProductos().then(setProductos);
  }, []);

  const handleProductoCreado = nuevo => {
    setProductos(prev => [...prev, { ...nuevo, id: nuevo.producto_id }]);
  };

  return (
    <div className="panel-productos">
      <h2>📦 Gestión de Productos</h2>
      <FormularioProducto onProductoCreado={handleProductoCreado} />
      <TablaProductos productos={productos} />
    </div>
  );
}