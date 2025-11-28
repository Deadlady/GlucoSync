const express = require('express');
const router = express.Router();
const pool = require('../db/mysql');
const multer = require('multer');
const path = require('path');

// 🖼️ Configurar almacenamiento de imágenes
const storage = multer.diskStorage({
  destination: path.join(__dirname, '../uploads'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}${ext}`);
  }
});
const upload = multer({ storage });

// 🟢 Obtener todos los productos
console.log('📥 POST /productos-mysql recibido');
router.get('/productos-mysql', async (_req, res) => {
  try {
    const [productos] = await pool.query('SELECT * FROM productos');
    res.json(productos);
  } catch (err) {
    console.error('❌ Error al obtener productos:', err);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

// 🟢 Crear un nuevo producto con imagen
router.post('/productos-mysql', upload.single('imagen'), async (req, res) => {
  const { nombre, descripcion, precio, stock, activo } = req.body;
  const imagen = req.file ? `/uploads/${req.file.filename}` : null;

  if (!nombre || !descripcion || !precio || !stock) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  try {
    const [resultado] = await pool.query(
      'INSERT INTO productos (nombre, descripcion, precio, stock, activo, imagen) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, descripcion, precio, stock, activo ?? true, imagen]
    );

    res.status(201).json({
      id: resultado.insertId,
      nombre,
      descripcion,
      precio,
      stock,
      activo: activo ?? true,
      imagen
    });
  } catch (err) {
    console.error('❌ Error al crear producto:', err);
    res.status(500).json({ error: 'Error al crear producto' });
  }
});

// 🟢 Actualizar un producto por ID (imagen opcional)
router.put('/productos-mysql/:id', upload.single('imagen'), async (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion, precio, stock, activo } = req.body;
  const imagen = req.file ? `/uploads/${req.file.filename}` : req.body.imagen || null;

  if (!nombre || !descripcion || !precio || !stock) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  try {
    await pool.query(
      'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ?, activo = ?, imagen = ? WHERE id = ?',
      [nombre, descripcion, precio, stock, activo ?? true, imagen, id]
    );

    res.json({ id, nombre, descripcion, precio, stock, activo: activo ?? true, imagen });
  } catch (err) {
    console.error('❌ Error al actualizar producto:', err);
    res.status(500).json({ error: 'Error al actualizar producto' });
  }
});

// 🟢 Eliminar un producto por ID
router.delete('/productos-mysql/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM productos WHERE id = ?', [id]);
    res.json({ mensaje: 'Producto eliminado' });
  } catch (err) {
    console.error('❌ Error al eliminar producto:', err);
    res.status(500).json({ error: 'Error al eliminar producto' });
  }
});

module.exports = router;