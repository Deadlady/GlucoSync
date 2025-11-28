const express = require('express');
const router = express.Router();
const verificarToken = require('../middlewares/verificarToken');
const verificarAdmin = require('../middlewares/verificarAdmin');
const jwt = require('jsonwebtoken');
const {
  obtenerProductos,
  insertarProducto,
  actualizarProducto,
  eliminarProducto // ✅ ¡Este es el que faltaba!
} = require('../controllers/productosController');
const {
  obtenerUsuarios,
  actualizarRol,
  eliminarUsuario
} = require('../controllers/adminController');
const conexion = require('../db/mysql');

// 🔌 Probar conexión MySQL
router.get('/test-mysql', (req, res) => {
  conexion.query('SELECT 1 + 1 AS resultado', (err, resultado) => {
    if (err) {
      console.error('❌ Error en la prueba de conexión:', err);
      return res.status(500).json({ error: 'Error al conectar con MySQL' });
    }
    res.json({ mensaje: 'Conexión exitosa', resultado: resultado[0].resultado });
  });
});

// 🧠 Ver token decodificado
router.get('/debug-token', verificarToken, (req, res) => {
  res.json({ token: req.usuario });
});

// 📋 Usuarios (modularizado)
router.get('/usuarios', verificarToken, verificarAdmin, obtenerUsuarios);
router.put('/usuarios/:id/rol', verificarToken, verificarAdmin, actualizarRol);
router.delete('/usuarios/:id', verificarToken, verificarAdmin, eliminarUsuario);

// 📦 Productos desde MySQL (modularizado)
router.get('/productos-mysql', verificarToken, verificarAdmin, obtenerProductos);
router.post('/productos-mysql', verificarToken, verificarAdmin, insertarProducto);
router.put('/productos-mysql/:id', verificarToken, verificarAdmin, actualizarProducto);
router.delete('/productos-mysql/:id', verificarToken, verificarAdmin, eliminarProducto);

// 🧨 Ruta comodín para debug
//router.all('*', (req, res) => {
  //console.log('🧨 Petición interceptada en admin.js:', req.method, req.url);
  //res.status(200).json({ mensaje: 'Ruta capturada en admin.js' });
//});

module.exports = router;