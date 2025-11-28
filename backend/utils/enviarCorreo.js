const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

module.exports = async function enviarCorreo(destinatario, codigo) {
  if (!destinatario || typeof destinatario !== 'string' || !destinatario.includes('@')) {
    console.error('❌ Email inválido o no definido:', destinatario);
    throw new Error('Correo electrónico inválido');
  }

  await transporter.sendMail({
    from: `"GlucoSync" <${process.env.EMAIL_USER}>`,
    to: destinatario,
    subject: 'Tu código de verificación',
    html: `
      <h2>Tu código es: <strong>${codigo}</strong></h2>
      <p>Ingresa este código en la app para activar tu cuenta.</p>
    `
  });
};