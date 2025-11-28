import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import './CompraExitosa.css';

export default function CompraExitosa() {
  const [carrito, setCarrito] = useState([]);
  const [total, setTotal] = useState(0);
  const [ordenId, setOrdenId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const carritoGuardado = JSON.parse(localStorage.getItem('carrito')) || [];
    setCarrito(carritoGuardado);
    setTotal(carritoGuardado.reduce((acc, p) => acc + Number(p.precio), 0));
    setOrdenId(`ORD-${Date.now().toString().slice(-6)}`);
  }, []);

  const generarPDF = () => {
    const doc = new jsPDF();
    const fecha = new Date().toLocaleString();

    doc.setFontSize(18);
    doc.text('🩺 GlucoSync - Confirmación de Compra', 20, 20);

    doc.setFontSize(12);
    doc.text(`Fecha: ${fecha}`, 20, 30);
    doc.text(`Número de orden: ${ordenId}`, 20, 37);
    doc.text(`Total: $${total.toFixed(2)}`, 20, 44);

    const productos = carrito.map(p => [p.nombre, `$${p.precio}`]);

    autoTable(doc, {
      head: [['Producto', 'Precio']],
      body: productos,
      startY: 55,
      theme: 'grid',
    });

    doc.save(`GlucoSync-${ordenId}.pdf`);
  };

  return (
    <div className="compra-exitosa-container fade-in">
      <div className="compra-card">
        <h2>🎉 ¡Compra realizada con éxito!</h2>
        <p>Gracias por tu compra. Recibirás un correo con los detalles.</p>

        <div className="compra-resumen">
          <h3>🧾 Resumen de compra</h3>
          <p><strong>Número de orden:</strong> {ordenId}</p>
          <ul>
            {carrito.map((p, i) => (
              <li key={i}>
                <span>{p.nombre}</span>
                <span>${Number(p.precio).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <p className="total-final">
            <strong>Total:</strong> ${total.toFixed(2)}
          </p>
        </div>

        <div className="compra-acciones">
          <button onClick={generarPDF} className="btn-pdf">
            📄 Descargar comprobante (PDF)
          </button>
          <button onClick={() => navigate('/')} className="btn-volver">
            🏠 Volver al Home
          </button>
        </div>
      </div>
    </div>
  );
}