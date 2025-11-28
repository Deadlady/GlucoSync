const express = require('express');
const router = express.Router();
const conexion = require('../db/mysql');

// 🛍️ Obtener productos públicos (solo activos)
router.get('/productos', (req, res) => {
  conexion.query('SELECT id, nombre, descripcion, precio FROM productos WHERE activo = true', (err, resultados) => {
    if (err) return res.status(500).json({ error: 'Error al obtener productos públicos' });
    res.json(resultados);
  });
});

// 🔍 Buscar productos por nombre
router.get('/buscar', (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length < 2) {
    return res.status(400).json({ error: 'Consulta inválida' });
  }

  const query = `
    SELECT id, nombre, descripcion, precio
    FROM productos
    WHERE activo = true AND nombre LIKE ?
  `;

  conexion.query(query, [`%${q}%`], (err, resultados) => {
    if (err) return res.status(500).json({ error: 'Error al buscar productos' });
    res.json(resultados);
  });
});

// 📄 Información pública (landing, contacto, etc.)
router.get('/info', (req, res) => {
  res.json({
    nombre: 'Catálogo Médico',
    descripcion: 'Plataforma para gestión y visualización de productos médicos.',
    contacto: 'soporte@catalogomedico.com',
    version: '1.0.0'
  });
});

module.exports = router;