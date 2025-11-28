require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// 📦 Rutas
const rutasAuth = require('./routes/auth');
const rutasUsuarios = require('./routes/usuarios');
const rutasSeguridad = require('./routes/seguridad');
const rutasPublicas = require('./routes/public');
const rutasReportes = require('./routes/reportes');
const rutasAdmin = require('./routes/admin');
const rutasProductos = require('./routes/productos');
const rutasPagos = require('./routes/pagos');

const app = express();
const PORT = process.env.PORT || 5000;

// 🎯 Configuración CORS
const corsOptions = {
  origin: ['http://localhost:3000', 'https://dashboard-library.vercel.app'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE']
};

// 🧩 Middlewares globales
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 📁 Servir archivos estáticos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 🔌 Rutas principales
app.use('/api/auth', rutasAuth);
app.use('/api/usuarios', rutasUsuarios);
app.use('/api/seguridad', rutasSeguridad);
app.use('/api/publico', rutasPublicas);
app.use('/api/reportes', rutasReportes);
app.use('/api/admin', rutasAdmin);
app.use('/api/productos', rutasProductos);
app.use('/api/pagos', rutasPagos);

console.log('🛠️ Rutas montadas correctamente');

// 🧨 Ruta comodín
app.all('*', (req, res) => {
  console.log('🚫 Ruta no encontrada:', req.method, req.url);
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// 🚀 Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});