const express = require('express');
const router = express.Router();
const conexion = require('../db/mysql');
const verificarToken = require('../middlewares/verificarToken');
const verificarAdmin = require('../middlewares/verificarAdmin');

// 📊 Contar usuarios por rol
router.get('/usuarios-por-rol', verificarToken, verificarAdmin, (req, res) => {
  const query = `
    SELECT rol, COUNT(*) AS cantidad
    FROM usuarios
    GROUP BY rol
  `;
  conexion.query(query, (err, resultados) => {
    if (err) return res.status(500).json({ error: 'Error al contar usuarios por rol' });
    res.json(resultados);
  });
});

// 📦 Contar productos activos/inactivos
router.get('/productos-activos', verificarToken, verificarAdmin, (req, res) => {
  const query = `
    SELECT activo, COUNT(*) AS cantidad
    FROM productos
    GROUP BY activo
  `;
  conexion.query(query, (err, resultados) => {
    if (err) return res.status(500).json({ error: 'Error al contar productos' });
    res.json(resultados);
  });
});

// 📅 Usuarios registrados recientemente
router.get('/usuarios-recientes', verificarToken, verificarAdmin, (req, res) => {
  const query = `
    SELECT id, nombre, email, created_at
    FROM usuarios
    ORDER BY created_at DESC
    LIMIT 10
  `;
  conexion.query(query, (err, resultados) => {
    if (err) return res.status(500).json({ error: 'Error al obtener usuarios recientes' });
    res.json(resultados);
  });
});

module.exports = router;