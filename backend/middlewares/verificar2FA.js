const conexion = require('../db/mysql');

const verificar2FA = (req, res, next) => {
  const { id } = req.usuario;

  conexion.query('SELECT activo2FA FROM usuarios WHERE id = ?', [id], (err, resultado) => {
    if (err || resultado.length === 0) {
      return res.status(403).json({ error: 'Usuario no encontrado o error de verificación' });
    }

    const activo2FA = resultado[0].activo2FA;

    if (!activo2FA) {
      return res.status(401).json({ error: '2FA no está activado para este usuario' });
    }

    // Si quieres exigir que el código haya sido verificado en esta sesión,
    // puedes usar una bandera como req.usuario.codigoVerificado = true
    // y verificarla aquí.

    next();
  });
};

module.exports = verificar2FA;