const express = require('express');
const router = express.Router();
const conexion = require('../db/mysql');
const crypto = require('crypto');
const { enviarCorreo } = require('../utils/email');

// 🔐 Solicitar recuperación de contraseña
router.post('/recuperar', async (req, res) => {
  const { email } = req.body;

  conexion.query('SELECT id, nombre FROM usuarios WHERE email = ?', [email], async (err, resultado) => {
    if (err || resultado.length === 0) {
      return res.status(404).json({ error: 'Correo no registrado' });
    }

    const usuario = resultado[0];
    const token = crypto.randomBytes(32).toString('hex');
    const expiracion = Date.now() + 1000 * 60 * 15; // 15 minutos

    conexion.query(
      'UPDATE usuarios SET tokenRecuperacion = ?, expiracionToken = ? WHERE id = ?',
      [token, expiracion, usuario.id],
      async (err) => {
        if (err) return res.status(500).json({ error: 'Error al generar token' });

        const enlace = `https://dashboard-library.vercel.app/reset-password?token=${token}`;
        await enviarCorreo({
          to: email,
          subject: 'Recuperación de contraseña',
          html: `<h2>Hola ${usuario.nombre}</h2><p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p><a href="${enlace}">${enlace}</a><p>Este enlace expirará en 15 minutos.</p>`
        });

        res.json({ mensaje: '📨 Enlace de recuperación enviado al correo' });
      }
    );
  });
});

// ✏️ Cambiar contraseña con token
router.post('/reset-password', (req, res) => {
  const { token, nuevaPassword } = req.body;

  conexion.query(
    'SELECT id, expiracionToken FROM usuarios WHERE tokenRecuperacion = ?',
    [token],
    (err, resultado) => {
      if (err || resultado.length === 0) {
        return res.status(400).json({ error: 'Token inválido o expirado' });
      }

      const usuario = resultado[0];
      if (Date.now() > usuario.expiracionToken) {
        return res.status(410).json({ error: 'Token expirado' });
      }

      conexion.query(
        'UPDATE usuarios SET password = ?, tokenRecuperacion = NULL, expiracionToken = NULL WHERE id = ?',
        [nuevaPassword, usuario.id],
        (err) => {
          if (err) return res.status(500).json({ error: 'Error al actualizar contraseña' });
          res.json({ mensaje: '🔐 Contraseña actualizada correctamente' });
        }
      );
    }
  );
});

module.exports = router;