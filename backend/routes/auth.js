const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const { OAuth2Client } = require('google-auth-library');
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
const conexion = require('../db/mysql');
const multer = require('multer');
const path = require('path');
const { authenticator } = require('otplib');
const generarCodigo = require('../utils/generarCodigo');
const enviarCorreo = require('../utils/enviarCorreo');
const pool = require('../db/mysql'); // ✅ Este es tu pool de promesas
const upload = require('../middlewares/upload'); // ajusta la ruta si lo guardaste en otro lugar

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// 🧩 Middlewares
const verificarToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token no proporcionado' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Token inválido' });
  }
};

const verificarAdmin = (req, res, next) => {
  const { id } = req.usuario;
  conexion.query('SELECT rol FROM usuarios WHERE id = ?', [id], (err, resultado) => {
    if (err || resultado.length === 0 || resultado[0].rol !== 'admin') {
      return res.status(403).json({ error: 'Acceso denegado' });
    }
    next();
  });
};


// 🧠 Debug token
router.get('/debug-token', verificarToken, (req, res) => {
  conexion.query('SELECT * FROM usuarios WHERE id = ?', [req.usuario.id], (err, resultado) => {
    if (err || resultado.length === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ token: req.usuario, usuario: resultado[0] });
  });
});

// 📦 Obtener productos
router.get('/productos-mysql', verificarToken, verificarAdmin, async (req, res) => {
  try {
    const [productos] = await pool.query('SELECT * FROM productos');

    console.log('📦 Productos cargados:', productos.length);

    if (productos.length === 0) {
      return res.status(200).json([]); // sin error, pero vacío
    }

    res.json(productos);
  } catch (err) {
    console.error('❌ Error al obtener productos:', err.message);
    res.status(500).json({ error: 'Error al obtener productos desde MySQL' });
  }
});

// 📤 Subir producto
router.post('/productos-mysql', verificarToken, verificarAdmin, (req, res) => {
  upload.single('imagen')(req, res, async (err) => {
    if (err) {
      console.error('❌ Error en Multer:', err.message);
      return res.status(400).json({ error: 'Error al procesar la imagen: ' + err.message });
    }

    const { nombre, descripcion, precio, stock, activo } = req.body;
    const precioNum = Number(precio);
    const stockNum = Number(stock);
    const activoBool = activo === '1' || activo === true || activo === 'true';

    if (!nombre || isNaN(precioNum)) {
      console.log('🚫 Datos inválidos:', { nombre, precio });
      return res.status(400).json({ error: 'Nombre y precio válidos son obligatorios' });
    }

    if (!req.file || !req.file.filename) {
      console.log('🚫 No se recibió imagen');
      return res.status(400).json({ error: 'Imagen no recibida' });
    }

    console.log('📦 Body recibido:', req.body);
    console.log('📸 Imagen recibida:', req.file.filename);

    const query = `
      INSERT INTO productos (nombre, descripcion, precio, stock, activo, imagen)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    try {
      const [resultado] = await pool.query(query, [
        nombre,
        descripcion,
        precioNum,
        stockNum ?? 0,
        activoBool,
        req.file.filename
      ]);

      console.log('✅ Producto insertado con ID:', resultado.insertId);
      return res.status(201).json({
        mensaje: '✅ Producto insertado',
        producto_id: resultado.insertId,
        imagen: req.file.filename
      });
    } catch (err) {
      console.error('❌ Error al insertar producto:', err.message);
      return res.status(500).json({ error: 'Error al insertar producto' });
    }
  });
});

// 🔐 Registro
router.post('/register', async (req, res) => {
  console.log('📨 Datos recibidos:', req.body);
  const { nombre, email, contraseña, rol } = req.body;

  if (!nombre || !email || !contraseña) {
    console.log('🚫 Faltan campos');
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!correoValido) {
    console.log('🚫 Correo inválido');
    return res.status(400).json({ error: 'Correo inválido' });
  }

  try {
    console.log('🔍 Verificando si el correo ya existe...');
    const [usuarios] = await conexion.query('SELECT * FROM usuarios WHERE email = ?', [email]);

    if (usuarios.length > 0) {
      console.log('🚫 El correo ya está registrado');
      return res.status(409).json({ error: 'El correo ya está registrado' });
    }

    console.log('🔐 Generando hash...');
    const hash = await bcrypt.hash(contraseña, 10);
    console.log('✅ Hash generado');

    console.log('📦 Insertando usuario...');
    const codigo_2fa = generarCodigo();
await enviarCorreo(email, codigo_2fa);

await conexion.query(
  'INSERT INTO usuarios (nombre, email, password, rol, verificado, codigo_2fa) VALUES (?, ?, ?, ?, ?, ?)',
  [nombre, email, hash, rol || 'usuario', 0, codigo_2fa]
);

    console.log('✅ Usuario registrado correctamente');
    res.status(201).json({ mensaje: '✅ Usuario registrado correctamente' });

  } catch (err) {
    console.error('❌ Error en registro:', err.message);
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
});

// 🔐 Login
router.post('/login', async (req, res) => {
  const { correo, contraseña } = req.body;

  conexion.query('SELECT * FROM usuarios WHERE email = ?', [correo], async (err, resultado) => {
    if (err || resultado.length === 0) return res.status(404).json({ error: 'Usuario no encontrado' });

    const usuario = resultado[0];
    const coincide = await bcrypt.compare(contraseña, usuario.password);
    if (!coincide) return res.status(401).json({ error: 'Contraseña incorrecta' });

    const token = jwt.sign({ id: usuario.id, rol: usuario.rol }, process.env.JWT_SECRET, { expiresIn: '2h' });

    // ✅ Guarda el token en la base de datos
    await conexion.query('UPDATE usuarios SET token = ? WHERE id = ?', [token, usuario.id]);

    res.json({
      usuario: {
        _id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      },
      token,
      mensaje: 'Login exitoso'
    });
  });
});

// 🔄 Solicitar recuperación
router.post('/solicitar-recuperacion', async (req, res) => {
  const { correo } = req.body;

  try {
    // Verificar existencia y estado del usuario
    const [usuarios] = await conexion.query(
      'SELECT id, verificado FROM usuarios WHERE email = ?',
      [correo]
    );

    if (usuarios.length === 0) {
      return res.status(404).json({ error: 'Correo no registrado' });
    }

    const usuario = usuarios[0];
    if (usuario.verificado !== 1) {
      return res.status(403).json({ error: 'Cuenta no verificada. Activa tu cuenta antes de recuperar.' });
    }

    // Generar token aleatorio y expiración
    const token = crypto.randomBytes(20).toString('hex');
    const expiracion = new Date(Date.now() + 3600000); // ✅ DATETIME compatible

    // Guardar en base de datos
    await conexion.query(
      'UPDATE usuarios SET resetToken = ?, expiracionToken = ? WHERE id = ?',
      [token, expiracion, usuario.id]
    );

    // Configurar y enviar correo
    const enlace = `http://localhost:3000/restablecer/${token}`; // ✅ LOCALHOST

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      to: correo,
      from: process.env.EMAIL_USER,
      subject: '🔐 Recuperación de contraseña',
      text: `Has solicitado un cambio de contraseña.\n\nHaz clic en el siguiente enlace para restablecerla:\n\n${enlace}\n\nEste enlace expirará en 1 hora.`
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ mensaje: '📩 Correo de recuperación enviado correctamente' });
  } catch (err) {
    console.error('❌ Error en recuperación:', err.message);
    res.status(500).json({ error: 'Error al procesar la solicitud de recuperación' });
  }
});

// 🔄 Restablecer contraseña
router.post('/restablecer/:token', async (req, res) => {
  const { token } = req.params;
  const { nuevaContraseña } = req.body;

  // Validación básica del token
  if (!token || typeof token !== 'string' || token.length < 20) {
    return res.status(400).json({ error: 'Token inválido o mal formado' });
  }

  try {
    // Buscar usuario con token válido y no expirado
    const [usuarios] = await conexion.query(
      'SELECT * FROM usuarios WHERE resetToken = ? AND expiracionToken > NOW()',
      [token]
    );

    if (usuarios.length === 0) {
      return res.status(400).json({ error: 'Token inválido o expirado' });
    }

    const usuario = usuarios[0];

    // Validar que la nueva contraseña sea diferente a la actual
    const mismaContraseña = await bcrypt.compare(nuevaContraseña, usuario.password);
    if (mismaContraseña) {
      return res.status(400).json({ error: 'La nueva contraseña debe ser diferente a la anterior.' });
    }

    // Generar nuevo hash
    const hash = await bcrypt.hash(nuevaContraseña, 10);

    // Actualizar contraseña y limpiar token
    await conexion.query(
      'UPDATE usuarios SET password = ?, resetToken = NULL, expiracionToken = NULL WHERE id = ?',
      [hash, usuario.id]
    );

    res.json({ mensaje: '🔒 Contraseña actualizada correctamente' });
  } catch (err) {
    console.error('❌ Error al restablecer contraseña:', err.message);
    res.status(500).json({ error: 'Error al restablecer la contraseña' });
  }
});

// Función auxiliar para consultas con promesas
function queryAsync(sql, params) {
  return new Promise((resolve, reject) => {
    conexion.query(sql, params, (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
}

router.post('/google-login', async (req, res) => {
  const { profile } = req.body;
  console.log('📥 Perfil recibido:', profile);

  try {
    if (!profile || !profile.email) {
      console.log('🚫 Perfil inválido o sin email');
      return res.status(400).json({ error: 'Perfil de Google inválido' });
    }

    const { name, email, picture } = profile;

    const [usuariosExistentes] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);

    if (usuariosExistentes.length === 0) {
      const password = await bcrypt.hash(email + process.env.JWT_SECRET, 10);

      const insertQuery = `
        INSERT INTO usuarios 
        (nombre, email, password, avatar, verificado, rol, codigo_2fa, fecha_creacion, tokenRecuperacion, expiracionToken, created_at) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const insertValues = [
        name,
        email,
        password,
        picture,
        true,
        'usuario',
        null,
        new Date(),
        null,
        null,
        new Date()
      ];

      const [resultadoInsert] = await pool.query(insertQuery, insertValues);
      console.log('🟢 Usuario insertado con ID:', resultadoInsert.insertId);
    }

    const [usuarioFinal] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);

    if (usuarioFinal.length === 0) {
      return res.status(500).json({ error: 'Error al recuperar usuario insertado' });
    }

    const usuario = usuarioFinal[0];

const tokenJWT = jwt.sign(
  { id: usuario.id, email: usuario.email, rol: usuario.rol },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
);

// ✅ Guarda el token en la base de datos
await pool.query('UPDATE usuarios SET token = ? WHERE id = ?', [tokenJWT, usuario.id]);

return res.json({
  _id: usuario.id,
  nombre: usuario.nombre,
  correo: usuario.email,
  avatar: usuario.avatar,
  rol: usuario.rol,
  secret2FA: usuario.secret2FA,
  activo2FA: usuario.activo2FA,
  token: tokenJWT,
  mensaje: 'Login con Google exitoso'
});
  } catch (err) {
    console.error('❌ Error en Google Login:', err.message, err.stack);
    res.status(500).json({ error: 'Error al procesar perfil de Google' });
  }
});

// 🔐 Activar 2FA
router.post('/activar-2fa-email', async (req, res) => {
  const { _id, email } = req.body;

  const codigo = generarCodigo(); // ej: 6 dígitos
  const expiracion = new Date(Date.now() + 10 * 60 * 1000); // 10 minutos

  try {
    await conexion.query(
      'UPDATE usuarios SET codigo_2fa = ?, expiracion_2fa = ?, activo2FA = true WHERE id = ?',
      [codigo, expiracion, _id]
    );

    await enviarCorreo(email, codigo); // ya lo tienes implementado
console.log('📨 Enviando a:', email);
    res.json({ success: true, mensaje: '📩 Código enviado por correo' });
  } catch (err) {
    console.error('❌ Error al activar 2FA por correo:', err);
    res.status(500).json({ error: 'Error al activar 2FA por correo' });
  }
});

// 🔐 Verificar cuenta con código 2FA
router.post('/verificar-2fa-email', async (req, res) => {
  const { _id, token } = req.body;

  try {
    const [usuarios] = await conexion.query(
      'SELECT codigo_2fa, expiracion_2fa FROM usuarios WHERE id = ?',
      [_id]
    );

    if (usuarios.length === 0) return res.status(404).json({ error: 'Usuario no encontrado' });

    const usuario = usuarios[0];

    if (usuario.expiracion_2fa < new Date()) {
      return res.status(400).json({ error: 'Código expirado' });
    }

    if (usuario.codigo_2fa !== token) {
      return res.status(401).json({ error: 'Código incorrecto' });
    }

    await conexion.query(
      'UPDATE usuarios SET verificado = 1, codigo_2fa = NULL, expiracion_2fa = NULL WHERE id = ?',
      [_id]
    );

    res.json({ success: true, mensaje: '✅ Verificación completada por correo' });
  } catch (err) {
    console.error('❌ Error al verificar código por correo:', err);
    res.status(500).json({ error: 'Error al verificar código' });
  }
});

//desactivar el 2FA
router.post('/desactivar-2fa-email', async (req, res) => {
  const { _id } = req.body;

  try {
    await conexion.query(
      'UPDATE usuarios SET codigo_2fa = NULL, expiracion_2fa = NULL, activo2FA = false WHERE id = ?',
      [_id]
    );

    res.json({ success: true, mensaje: '🔓 2FA desactivado correctamente' });
  } catch (err) {
    console.error('❌ Error al desactivar 2FA por correo:', err);
    res.status(500).json({ error: 'Error al desactivar 2FA por correo' });
  }
});


module.exports = router;