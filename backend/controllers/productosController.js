// controllers/productosController.js
const pool = require('../db/mysql');
const path = require('path');

// Obtener todos los productos
const obtenerProductos = async (req, res) => {
  try {
    const [productos] = await pool.query('SELECT * FROM productos');
    res.json(productos);
  } catch (err) {
    console.error('❌ Error al obtener productos:', err);
    res.status(500).json({ error: 'Error al obtener productos desde MySQL' });
  }
};

// Insertar un nuevo producto con imagen
const insertarProducto = async (req, res) => {
  const { nombre, descripcion, precio, stock, activo } = req.body;
  const imagen = req.file;

  if (!nombre || !descripcion || !precio || !stock || !imagen) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios, incluyendo la imagen.' });
  }

  const rutaImagen = `/uploads/${imagen.filename}`;

  try {
    const [resultado] = await pool.query(
      'INSERT INTO productos (nombre, descripcion, precio, stock, activo, imagen) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, descripcion, precio, stock, activo === 'true' || activo === true, rutaImagen]
    );

    const nuevoProducto = {
      id: resultado.insertId,
      nombre,
      descripcion,
      precio,
      stock,
      activo: activo === 'true' || activo === true,
      imagen: rutaImagen
    };

    res.status(201).json(nuevoProducto);
  } catch (err) {
    console.error('❌ Error al insertar producto:', err);
    res.status(500).json({ error: 'Error al crear producto en MySQL' });
  }
};

// Actualizar producto por ID
const actualizarProducto = async (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion, precio, stock, activo } = req.body;
  try {
    await pool.query(
      'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ?, activo = ? WHERE id = ?',
      [nombre, descripcion, precio, stock, activo, id]
    );
    res.json({ id, nombre, descripcion, precio, stock, activo });
  } catch (err) {
    console.error('❌ Error al actualizar producto:', err);
    res.status(500).json({ error: 'Error al actualizar producto en MySQL' });
  }
};

// Eliminar producto
const eliminarProducto = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM productos WHERE id = ?', [id]);
    res.json({ mensaje: 'Producto eliminado' });
  } catch (err) {
    console.error('❌ Error al eliminar producto:', err);
    res.status(500).json({ error: 'Error al eliminar producto en MySQL' });
  }
};

module.exports = {
  obtenerProductos,
  insertarProducto,
  actualizarProducto,
  eliminarProducto
};