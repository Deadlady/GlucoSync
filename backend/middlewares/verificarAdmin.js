// middlewares/verificarAdmin.js
const conexion = require('../db/mysql');

// ✅ Middleware para verificar si el usuario tiene rol de administrador
const verificarAdmin = (req, res, next) => {
  const { id, rol } = req.usuario;

  // Si el token ya indica que es admin, no consultamos la base
  if (rol === 'admin') {
    return next();
  }

  // 🔍 Consulta adicional por si el token no incluye el rol
  conexion.query('SELECT rol FROM usuarios WHERE id = ?', [id], (err, resultado) => {
    if (err) {
      console.error('❌ Error al verificar rol en la base de datos:', err);
      return res.status(500).json({ error: 'Error interno al verificar rol' });
    }

    if (resultado.length === 0 || resultado[0].rol !== 'admin') {
      return res.status(403).json({ error: 'Acceso denegado: se requiere rol de administrador' });
    }

    next(); // ✅ Usuario confirmado como admin
  });
};

module.exports = verificarAdmin;