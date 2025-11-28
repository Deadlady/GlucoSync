const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com', // o el host de tu proveedor
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// 📧 Enviar correo genérico
const enviarCorreo = async ({ to, subject, html }) => {
  try {
    await transporter.sendMail({
      from: `"Catalogo Médico" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    });
    console.log('📨 Correo enviado a:', to);
  } catch (err) {
    console.error('❌ Error al enviar correo:', err.message);
  }
};

module.exports = { enviarCorreo };