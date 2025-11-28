const bcrypt = require('bcrypt');
const conexion = require('./db/mysql'); // Asegúrate de que esta conexión esté bien configurada

const insertarUsuario = async () => {
  const nombre = 'Admin';
  const email = 'Admin@test.com';
  const passwordPlano = 'Admin1234';
  const rol = 'admin';

  try {
    const passwordEncriptada = await bcrypt.hash(passwordPlano, 10);

    const query = `
      INSERT INTO usuarios (nombre, email, password, rol, verificado)
      VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(query, [nombre, email, passwordEncriptada, rol, true], (err, resultado) => {
      if (err) {
        console.error('❌ Error al insertar usuario:', err);
      } else {
        console.log('✅ Usuario insertado con ID:', resultado.insertId);
      }
      process.exit(); // Finaliza el script
    });
  } catch (error) {
    console.error('❌ Error al encriptar contraseña:', error);
    process.exit();
  }
};

insertarUsuario();