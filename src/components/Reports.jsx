import React from 'react';
import './Reports.css';
import { Link } from 'react-router-dom';
import { FaCalendarDay, FaChartLine, FaClock } from 'react-icons/fa';

function Reports() {
  return (
    <div className="reports-container">
      <h2>🩺 Informes de Glucosa</h2>
      <p className="reports-description">
        Visualiza tus reportes, analiza tendencias y descarga gráficos para seguimiento clínico. Los informes están diseñados para apoyar decisiones médicas y mejorar tu control glucémico.
      </p>

      <div className="reports-grid">
        <div className="report-card">
          <h3><FaCalendarDay /> Reporte Diario</h3>
          <p>Último registro: <strong>112 mg/dL</strong> — 8:30 AM</p>
          <p>Variación respecto al día anterior: <span className="positivo">+5 mg/dL</span></p>
          <Link to="/report/diario">
            <button className="report-btn">📄 Ver Detalles</button>
          </Link>
        </div>

        <div className="report-card">
          <h3><FaChartLine /> Reporte Semanal</h3>
          <p>Promedio semanal: <strong>104 mg/dL</strong></p>
          <p>Tendencia: <span className="neutro">Estable</span></p>
          <Link to="/report/semanal">
            <button className="report-btn">📊 Ver Detalles</button>
          </Link>
        </div>

        <div className="report-card">
          <h3><FaClock /> Tiempo en Rango</h3>
          <p>Rango óptimo: <strong>70–140 mg/dL</strong></p>
          <p>Tiempo en rango esta semana: <span className="positivo">82%</span></p>
          <Link to="/report/rango">
            <button className="report-btn">⏱ Ver Detalles</button>
          </Link>
        </div>
      </div>

      <div className="reports-footer">
        <p>📥 Puedes exportar tus informes en PDF para compartir con tu médico.</p>
      </div>
    </div>
  );
}

export default Reports;