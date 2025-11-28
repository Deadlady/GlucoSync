const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');
const verificarToken = require('../middlewares/verificarToken');

const {
  actualizarPerfil,
  activar2FA,
  verificar2FA,
  obtenerPerfil,
  loginUsuario // ✅ Importado aquí
} = require('../controllers/usuariosController');

// 📤 Configuración de subida de imagen
const storage = multer.diskStorage({
  destination: path.join(__dirname, '../uploads'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  }
});
const upload = multer({ storage });

// 🔐 Login (sin token)
router.post('/login', loginUsuario); // ✅ Ruta agregada

// 🧑‍🎨 Actualizar perfil
router.put('/update', verificarToken, upload.single('avatar'), actualizarPerfil);

// 🔐 Activar 2FA
router.post('/activar-2fa', verificarToken, activar2FA);

// 🔐 Verificar código 2FA
router.post('/verificar-2fa', verificarToken, verificar2FA);

// 📋 Obtener perfil
router.get('/perfil', verificarToken, obtenerPerfil);

module.exports = router;