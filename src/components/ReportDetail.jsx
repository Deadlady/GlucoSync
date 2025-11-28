import React from 'react';
import { useParams } from 'react-router-dom';
import './Reports.css';

function ReportDetail() {
  const { tipo } = useParams();

  const detalles = {
    diario: {
      titulo: '📅 Reporte Diario',
      descripcion: 'Muestra las variaciones por hora y destaca picos inusuales.',
    },
    semanal: {
      titulo: '📊 Reporte Semanal',
      descripcion: 'Analiza tendencias por día y promedios generales por semana.',
    },
    rango: {
      titulo: '⏱ Tiempo en Rango',
      descripcion: 'Calcula el porcentaje del tiempo con glucosa entre 70 y 130 mg/dL.',
    },
  };

  const reporte = detalles[tipo] || {
    titulo: 'Reporte no encontrado',
    descripcion: 'Este informe no está disponible.',
  };

  return (
    <div className="reports-container">
      <div className="report-card">
        <h2>{reporte.titulo}</h2>
        <p>{reporte.descripcion}</p>
        <button onClick={() => window.history.back()}>🔙 Volver</button>
      </div>
    </div>
  );
}

export default ReportDetail;