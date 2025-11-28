import { useEffect, useState } from 'react';
import axios from 'axios';
import './HistorialCompras.css';

export default function HistorialCompras({ usuarioId }) {
  const [compras, setCompras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [activo, setActivo] = useState('historial');

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/pagos/historial/${usuarioId}`)
      .then(res => {
        setCompras(res.data);
        setCargando(false);
      })
      .catch(err => {
        console.error('❌ Error al cargar historial:', err);
        setError('No se pudo cargar el historial.');
        setCargando(false);
      });
  }, [usuarioId]);

  return (
    <div className="dashboard-container">
      <h2>👤 Panel del Usuario</h2>

      <div className="dashboard-tabs">
        <button
          className={activo === 'historial' ? 'activo' : ''}
          onClick={() => setActivo('historial')}
        >
          🧾 Historial
        </button>
        <button
          className={activo === 'perfil' ? 'activo' : ''}
          onClick={() => setActivo('perfil')}
        >
          ⚙️ Perfil
        </button>
      </div>

      {activo === 'historial' && (
        <div className="historial-container">
          <h3>🧾 Historial de Compras</h3>

          {cargando ? (
            <p className="historial-cargando">⏳ Cargando historial...</p>
          ) : error ? (
            <p className="historial-error">{error}</p>
          ) : compras.length === 0 ? (
            <p className="historial-vacio">No hay compras registradas.</p>
          ) : (
            <ul className="historial-lista">
              {compras.map((c) => (
                <li key={c.id} className="historial-item">
                  <div className="historial-header">
                    <strong>🗓 {new Date(c.fecha).toLocaleString()}</strong>
                    <span>💰 ${Number(c.total).toFixed(2)}</span>
                  </div>
                  <ul className="historial-productos">
                    {JSON.parse(c.productos).map((p, i) => (
                      <li key={i}>• {p.nombre}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {activo === 'perfil' && (
        <div className="perfil-container">
          <h3>⚙️ Configuración del Perfil</h3>
          <p>Próximamente podrás editar tus datos, cambiar contraseña y más.</p>
        </div>
      )}
    </div>
  );
}