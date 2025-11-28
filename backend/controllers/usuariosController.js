require('dotenv').config();
const pool = require('../db/mysql'); // ✅ Usamos el pool con promesas
const { authenticator } = require('otplib');
const qrcode = require('qrcode');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 🧑‍🎨 Actualizar perfil
const actualizarPerfil = async (req, res) => {
  const { nombre } = req.body;
  const id = req.usuario.id;
  const avatarPath = req.file ? `/uploads/${req.file.filename}` : null;

  const query = avatarPath
    ? 'UPDATE usuarios SET nombre = ?, avatar = ? WHERE id = ?'
    : 'UPDATE usuarios SET nombre = ? WHERE id = ?';

  const params = avatarPath ? [nombre, avatarPath, id] : [nombre, id];

  try {
    await pool.query(query, params);
    res.json({ mensaje: 'Perfil actualizado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar perfil' });
  }
};

// 🔐 Activar 2FA
const activar2FA = async (req, res) => {
  const id = req.usuario.id;
  const secret = authenticator.generateSecret();
  const otpauth = authenticator.keyuri(id.toString(), 'CatalogoMedicoApp', secret);
  const qr = await qrcode.toDataURL(otpauth);

  try {
    await pool.query(
      'UPDATE usuarios SET secret2FA = ?, activo2FA = true WHERE id = ?',
      [secret, id]
    );
    res.json({ qr });
  } catch (err) {
    res.status(500).json({ error: 'No se pudo activar 2FA' });
  }
};

// 🔐 Verificar código 2FA
const verificar2FA = async (req, res) => {
  const { token } = req.body;
  const id = req.usuario.id;

  try {
    const [resultado] = await pool.query('SELECT secret2FA FROM usuarios WHERE id = ?', [id]);
    if (resultado.length === 0)
      return res.status(400).json({ error: 'Usuario no tiene 2FA activado' });

    const secret = resultado[0].secret2FA;
    const isValid = authenticator.verify({ token, secret });

    if (!isValid) return res.status(401).json({ error: 'Código inválido' });
    res.json({ mensaje: '✅ Código verificado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al verificar código 2FA' });
  }
};

// 📋 Obtener perfil del usuario autenticado
const obtenerPerfil = async (req, res) => {
  const id = req.usuario.id;

  try {
    const [resultado] = await pool.query(
      'SELECT id, nombre, email, avatar, rol, activo2FA FROM usuarios WHERE id = ?',
      [id]
    );
    if (resultado.length === 0)
      return res.status(404).json({ error: 'Usuario no encontrado' });

    res.json(resultado[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener perfil' });
  }
};

// 🔐 Iniciar sesión
const loginUsuario = async (req, res) => {
  const { email, password } = req.body;
  console.log('🔐 LoginUsuario ejecutado con:', email);

  try {
    const [resultado] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);
    if (resultado.length === 0)
      return res.status(401).json({ error: 'Usuario no encontrado' });

    const usuario = resultado[0];
    const passwordValida = await bcrypt.compare(password, usuario.password);
    if (!passwordValida)
      return res.status(401).json({ error: 'Contraseña incorrecta' });

    const payload = { id: usuario.id, rol: usuario.rol };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '2h' });

    res.json({
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
        activo2FA: usuario.activo2FA
      }
    });
  } catch (err) {
    console.error('❌ Error en loginUsuario:', err.message);
    res.status(500).json({ error: 'Error en la base de datos' });
  }
};

module.exports = {
  actualizarPerfil,
  activar2FA,
  verificar2FA,
  obtenerPerfil,
  loginUsuario
};