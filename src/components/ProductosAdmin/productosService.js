import axios from 'axios';

//Servicio para obtener productos desde MySQL
export async function obtenerProductos() {
  const token = localStorage.getItem('token');
  const res = await axios.get('http://localhost:5000/api/admin/productos-mysql', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
}