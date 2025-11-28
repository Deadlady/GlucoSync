const conexion = require('../db/mysql');

// 📋 Obtener todos los usuarios
const obtenerUsuarios = (req, res) => {
  conexion.query('SELECT id, nombre, email, rol, activo2FA FROM usuarios', (err, resultados) => {
    if (err) return res.status(500).json({ error: 'Error al obtener usuarios' });
    res.json(resultados);
  });
};

// ✏️ Actualizar rol de usuario
const actualizarRol = (req, res) => {
  const { id } = req.params;
  const { rol } = req.body;

  if (!['admin', 'usuario'].includes(rol)) {
    return res.status(400).json({ error: 'Rol inválido' });
  }

  conexion.query('UPDATE usuarios SET rol = ? WHERE id = ?', [rol, id], (err, resultado) => {
    if (err) return res.status(500).json({ error: 'Error al actualizar rol' });
    if (resultado.affectedRows === 0) return res.status(404).json({ error: 'Usuario no encontrado' });

    res.json({ mensaje: '✅ Rol actualizado correctamente' });
  });
};

// 🗑️ Eliminar usuario
const eliminarUsuario = (req, res) => {
  const { id } = req.params;

  conexion.query('DELETE FROM usuarios WHERE id = ?', [id], (err, resultado) => {
    if (err) return res.status(500).json({ error: 'Error al eliminar usuario' });
    if (resultado.affectedRows === 0) return res.status(404).json({ error: 'Usuario no encontrado' });

    res.json({ mensaje: '🗑️ Usuario eliminado correctamente' });
  });
};

module.exports = {
  obtenerUsuarios,
  actualizarRol,
  eliminarUsuario
};