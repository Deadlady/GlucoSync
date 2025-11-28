const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const mysql = require('../db/mysql');
const nodemailer = require('nodemailer');

// Configurar transporte de correo
const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Función para calcular el total del carrito
function calcularTotal(carrito) {
  return carrito.reduce((acc, p) => acc + Number(p.precio), 0);
}

// Función para enviar correo de confirmación
function enviarCorreoConfirmacion(destinatario, carrito, total) {
  const mensaje = `
    ¡Gracias por tu compra! 🎉
    Total: $${total.toFixed(2)}
    Productos:
    ${carrito.map(p => `• ${p.nombre}`).join('\n')}
  `;

  transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: destinatario,
    subject: 'Confirmación de compra - GlucoSync',
    text: mensaje
  }, (error, info) => {
    if (error) {
      console.error('❌ Error al enviar correo:', error);
    } else {
      console.log('📧 Correo enviado:', info.response);
    }
  });
}

// ✅ Ruta para crear sesión de pago con Stripe
router.post('/crear-sesion', async (req, res) => {
  const { carrito, usuario_id, correo } = req.body;

  const line_items = carrito.map((producto) => ({
    price_data: {
      currency: 'mxn',
      product_data: {
        name: producto.nombre,
        images: producto.imagen ? [producto.imagen] : undefined,
      },
      unit_amount: Math.round(producto.precio * 100),
    },
    quantity: 1,
  }));

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: 'http://localhost:3000/compra-exitosa',
      cancel_url: 'http://localhost:3000/carrito',
    });

    const total = calcularTotal(carrito);

    // ✅ Guardar la compra en la base de datos
    await mysql.query(
      'INSERT INTO compras (usuario_id, productos, total) VALUES (?, ?, ?)',
      [usuario_id, JSON.stringify(carrito), total]
    );

    // ✅ Enviar correo de confirmación
    if (correo) {
      enviarCorreoConfirmacion(correo, carrito, total);
    }

    res.json({ url: session.url });
  } catch (err) {
    console.error('❌ Error al crear sesión de Stripe:', err);
    res.status(500).json({ error: 'No se pudo crear la sesión de pago' });
  }
});

// ✅ Ruta para consultar historial de compras por usuario
router.get('/historial/:usuario_id', async (req, res) => {
  try {
    const [rows] = await mysql.query(
      'SELECT * FROM compras WHERE usuario_id = ? ORDER BY fecha DESC',
      [req.params.usuario_id]
    );
    res.json(rows);
  } catch (err) {
    console.error('❌ Error al obtener historial:', err);
    res.status(500).json({ error: 'No se pudo obtener el historial' });
  }
});

module.exports = router;