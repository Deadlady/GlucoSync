import { GoogleLogin } from '@react-oauth/google';
import jwt_decode from 'jwt-decode';

function LoginGoogle() {
  const handleLoginSuccess = async (credentialResponse) => {
    const decoded = jwt_decode(credentialResponse.credential);

    const usuarioGoogle = {
      nombre: decoded.name,
      correo: decoded.email,
      avatar: decoded.picture,
    };

    // Enviar al backend
    const res = await fetch('http://localhost:5000/api/auth/google-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(usuarioGoogle),
    });

    const data = await res.json();
    localStorage.setItem('usuario', JSON.stringify(data));
    window.location.href = '/';
  };

  return (
    <div className="form-card">
      <h2>Iniciar sesión con Google</h2>
      <GoogleLogin
        onSuccess={handleLoginSuccess}
        onError={() => alert('Error al iniciar sesión con Google')}
      />
    </div>
  );
}

export default LoginGoogle;