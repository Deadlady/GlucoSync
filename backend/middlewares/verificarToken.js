// middlewares/verificarToken.js
const jwt = require('jsonwebtoken');

// 🧩 Middleware para verificar el token JWT
const verificarToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  console.log('🔐 Authorization Header:', authHeader); // ✅ Log dentro del middleware

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token no proporcionado o mal formado' });
  }

  const token = authHeader.split(' ')[1];
  console.log('🔐 Token extraído:', token);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('🧾 Usuario decodificado:', decoded);
    console.log('🔐 JWT_SECRET:', process.env.JWT_SECRET);

    req.usuario = decoded; // ✅ Aquí se asigna el usuario
    next();
  } catch (err) {
    console.error('❌ Error al verificar token:', err.message);
    res.status(401).json({ error: 'Token inválido o expirado' });
  }
};

module.exports = verificarToken;