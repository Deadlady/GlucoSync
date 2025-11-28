import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCarrito } from './CarritoContext';
import './ProductoDetalle.css';

export default function ProductoDetalle() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const { agregarProducto } = useCarrito();
  const [loading, setLoading] = useState(false);
  const [agregando, setAgregando] = useState(false);

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/productos/productos-mysql')
      .then((res) => {
        const encontrado = res.data.find((p) => String(p.id) === id);
        setProducto(encontrado);
      })
      .catch((err) => console.error('❌ Error al cargar producto:', err));
  }, [id]);

  if (!producto) return <p className="detalle-cargando">Cargando producto...</p>;

  const handleAgregar = () => {
    setAgregando(true);
    const productoSanitizado = {
      nombre: producto.nombre,
      precio: Number(producto.precio),
      imagen: producto.imagen,
    };
    agregarProducto(productoSanitizado);
    setTimeout(() => setAgregando(false), 1000);
  };

  const handleComprarAhora = async () => {
    const productoSanitizado = {
      nombre: producto.nombre,
      precio: Number(producto.precio),
      imagen: producto.imagen,
    };

    localStorage.setItem('carrito', JSON.stringify([productoSanitizado]));
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/pagos/crear-sesion', {
        carrito: [productoSanitizado],
        usuario_id: 13, // Reemplaza con el ID real del usuario
        correo: 'juanjlppez241@gmail.com', // Reemplaza con el correo real del usuario
      });

      window.location.href = res.data.url;
    } catch (err) {
      console.error('❌ Error al iniciar pago:', err);
      alert('Hubo un error al procesar el pago.');
      setLoading(false);
    }
  };

  return (
    <div className="detalle-container">
      <img src={producto.imagen} alt={producto.nombre} className="detalle-img" />
      <div className="detalle-info">
        <h2>{producto.nombre}</h2>
        <p>{producto.descripcion}</p>
        <p><strong>Precio:</strong> ${Number(producto.precio).toFixed(2)}</p>
        <p><strong>Stock:</strong> {producto.stock}</p>
        <p className={producto.activo ? 'activo' : 'inactivo'}>
          <strong>Estado:</strong> {producto.activo ? '🟢 Activo' : '🔴 Inactivo'}
        </p>

        <button
          onClick={handleAgregar}
          className={`btn-agregar ${agregando ? 'cargando' : ''}`}
          disabled={agregando}
        >
          {agregando ? 'Agregando...' : '🛒 Agregar al carrito'}
        </button>

        <button
          onClick={handleComprarAhora}
          className={`btn-comprar ${loading ? 'cargando' : ''}`}
          disabled={loading}
        >
          {loading ? 'Procesando pago...' : '💳 Comprar ahora'}
        </button>
      </div>
    </div>
  );
}