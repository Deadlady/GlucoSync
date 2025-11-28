const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  correo: {
    type: String,
    required: true,
    unique: true
  },
  contraseña: {
    type: String,
    required: false,
  },
  avatar: {
    type: String,
    default: ''
  },
  secret2FA: {
    type: String,
    default: ''
  },
  rol: {
    type: String,
    enum: ['admin', 'usuario'],
    default: 'usuario'
  }
});

module.exports = mongoose.model('Usuario', usuarioSchema);