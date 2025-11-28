import React, { useState, useEffect } from 'react';
import './PerfilEditor.css';

function PerfilEditor() {
  const [usuario, setUsuario] = useState({ nombre: '', avatar: '', _id: '', email: '', activo2FA: false });
  const [codigo2FA, setCodigo2FA] = useState('');
  const [mensaje2FA, setMensaje2FA] = useState('');
  const [activo2FA, setActivo2FA] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('usuario');
    if (stored) {
      const user = JSON.parse(stored);
      setUsuario(user);
      setActivo2FA(user.activo2FA || false);
    }
  }, []);

  const handleGuardar = async () => {
    try {
      const formData = new FormData();
      formData.append('nombre', usuario.nombre);
      formData.append('_id', usuario._id);
      if (usuario.avatar instanceof File) {
        formData.append('avatar', usuario.avatar);
      }

      const res = await fetch('http://localhost:5000/api/auth/update', {
        method: 'PUT',
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem('usuario', JSON.stringify(data.usuario));
        alert('Perfil actualizado');
        window.location.href = '/dashboard';
      } else {
        alert('Error al actualizar perfil');
      }
    } catch (err) {
      alert('Error de conexión con el servidor');
    }
  };

  const activar2FAporCorreo = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/activar-2fa-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ _id: usuario._id, email: usuario.correo })
      });

      const data = await res.json();
      if (data.success) {
        setMensaje2FA('📩 Código enviado a tu correo. Ingresa el código para verificar.');
      } else {
        setMensaje2FA('❌ No se pudo enviar el código');
      }
    } catch (err) {
      console.error('❌ Error al activar 2FA por correo:', err);
      setMensaje2FA('Error de conexión con el servidor');
    }
  };

  const verificar2FA = async () => {
    if (codigo2FA.length !== 6) {
      setMensaje2FA('❌ El código debe tener 6 dígitos');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/auth/verificar-2fa-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ _id: usuario._id, token: codigo2FA })
      });

      const data = await res.json();
      if (data.success) {
        setMensaje2FA('✅ Verificación completada. 2FA activado.');
        setActivo2FA(true);
        setCodigo2FA('');
        const actualizado = { ...usuario, activo2FA: true };
        setUsuario(actualizado);
        localStorage.setItem('usuario', JSON.stringify(actualizado));
      } else {
        setMensaje2FA(data.error || '❌ Código inválido');
      }
    } catch (err) {
      console.error('❌ Error al verificar código:', err);
      setMensaje2FA('Error al verificar código');
    }
  };

  const desactivar2FA = async () => {
  try {
    const res = await fetch('http://localhost:5000/api/auth/desactivar-2fa-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ _id: usuario._id })
    });

    const data = await res.json();
    if (data.success) {
      const actualizado = { ...usuario, activo2FA: false };
      setActivo2FA(false);
      setUsuario(actualizado);
      localStorage.setItem('usuario', JSON.stringify(actualizado));
      setMensaje2FA('🔓 2FA desactivado correctamente');
    } else {
      setMensaje2FA('❌ No se pudo desactivar');
    }
  } catch (err) {
    console.error('❌ Error al desactivar:', err);
    setMensaje2FA('Error al desactivar 2FA');
  }
};

  return (
    <div className="form-card">
      <h2>Editar Perfil</h2>

      <input
        type="text"
        value={usuario.nombre}
        onChange={(e) => setUsuario({ ...usuario, nombre: e.target.value })}
        placeholder="Nombre"
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setUsuario({ ...usuario, avatar: e.target.files[0] })}
      />

      {usuario.avatar && typeof usuario.avatar === 'object' && (
        <img
          src={URL.createObjectURL(usuario.avatar)}
          alt="Vista previa"
          style={{ width: '80px', height: '80px', borderRadius: '50%', marginTop: '1rem' }}
        />
      )}

      <button onClick={handleGuardar}>Guardar cambios</button>

      <hr style={{ margin: '2rem 0' }} />
      <h3>Verificación en dos pasos (2FA)</h3>

      {activo2FA ? (
        <>
          <p style={{ color: '#27ae60' }}>🔒 2FA está activo en tu cuenta</p>
          <button onClick={desactivar2FA}>Desactivar 2FA</button>
        </>
      ) : (
        <>
          <button onClick={activar2FAporCorreo}>Activar 2FA por correo</button>
          <input
            type="text"
            placeholder="Ingresa el código de 6 dígitos"
            value={codigo2FA}
            onChange={(e) => setCodigo2FA(e.target.value)}
            style={{ marginTop: '1rem' }}
          />
          <button onClick={verificar2FA} style={{ marginTop: '0.5rem' }}>Verificar código</button>
        </>
      )}

      {mensaje2FA && <p style={{ marginTop: '1rem', fontWeight: 'bold' }}>{mensaje2FA}</p>}
    </div>
  );
}

export default PerfilEditor;