require('dotenv').config();
const mysql = require('mysql2/promise'); // ✅ Usamos el wrapper de promesas

// 🔧 Crear pool de conexiones con soporte para Promesas
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 🧪 Verificar conexión inicial con Promesas
(async () => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS resultado');
    console.log('✅ Conexión MySQL OK:', rows[0].resultado);
  } catch (err) {
    console.error('❌ Error al conectar a MySQL:', err.message);
  }
})();

module.exports = pool;