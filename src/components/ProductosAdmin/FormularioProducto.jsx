// 1. Importa el archivo CSS que creamos antes
import './FormularioProducto.css'; 

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import { useState } from 'react';

// Tu esquema de validación (sin cambios)
const schema = yup.object().shape({
  nombre: yup.string().required('El nombre es obligatorio'),
  descripcion: yup.string().required('La descripción es obligatoria'),
  precio: yup
    .number()
    .typeError('Debe ser un número')
    .positive('Debe ser positivo')
    .required('El precio es obligatorio'),
  stock: yup
    .number()
    .typeError('Debe ser un número')
    .integer('Debe ser un número entero')
    .min(0, 'No puede ser negativo')
    .required('El stock es obligatorio')
});

export default function FormularioProducto({ onProductoCreado }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({ resolver: yupResolver(schema) });

  const [error, setError] = useState(null);
  const [imagenFile, setImagenFile] = useState(null);
  const [activo, setActivo] = useState(true);

  // Tu nueva lógica de envío, que se mantiene intacta
  const onSubmit = async (data) => {
    setError(null);

    if (!imagenFile) {
      setError('Debes seleccionar una imagen');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();

      formData.append('nombre', data.nombre);
      formData.append('descripcion', data.descripcion);
      formData.append('precio', Number(data.precio));
      formData.append('stock', Number(data.stock));
      formData.append('activo', activo ? 1 : 0);
      formData.append('imagen', imagenFile);

      console.log('📤 Enviando producto...');
      console.log('📤 Enviando a /api/productos/productos-mysql');
      const res = await axios.post('http://localhost:5000/api/productos/productos-mysql', formData, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        timeout: 10000
      });

      if (res.status === 201) {
        const nuevoProducto = {
          id: res.data.producto_id,
          nombre: data.nombre,
          descripcion: data.descripcion,
          precio: Number(data.precio),
          stock: Number(data.stock),
          activo: activo,
          imagen: res.data.imagen
        };

        onProductoCreado(nuevoProducto);
        alert('✅ Producto agregado con éxito');
        reset();
        setImagenFile(null);
        setActivo(true);
      } else {
        throw new Error('Respuesta inesperada del servidor');
      }
    } catch (err) {
      console.error('❌ Error al crear producto:', err.response?.data || err.message);
      setError('No se pudo crear el producto. Verifica los datos o intenta más tarde.');
    }
  };

  return (
    // 2. Aquí aplicamos las clases CSS personalizadas
    <form onSubmit={handleSubmit(onSubmit)} className="form-producto">
      <h2 className="form-titulo">Agregar Nuevo Producto</h2>

      <input
        type="text"
        placeholder="Nombre del Producto"
        {...register('nombre')}
        className="form-input"
      />
      {errors.nombre && <p className="form-error">{errors.nombre.message}</p>}

      <textarea
        placeholder="Descripción detallada"
        {...register('descripcion')}
        className="form-input"
        rows="4"
      />
      {errors.descripcion && <p className="form-error">{errors.descripcion.message}</p>}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImagenFile(e.target.files[0])}
        className="form-input form-input-file"
      />
      {imagenFile && <p className="file-selected-text">Imagen seleccionada: {imagenFile.name}</p>}

      <div className="form-grid">
        <div>
          <input
            type="number"
            placeholder="Precio"
            step="0.01"
            {...register('precio')}
            className="form-input"
          />
          {errors.precio && <p className="form-error">{errors.precio.message}</p>}
        </div>
        <div>
          <input
            type="number"
            placeholder="Stock"
            {...register('stock')}
            className="form-input"
          />
          {errors.stock && <p className="form-error">{errors.stock.message}</p>}
        </div>
      </div>

      <div className="checkbox-container">
        <input
          type="checkbox"
          checked={activo}
          onChange={(e) => setActivo(e.target.checked)}
          className="form-checkbox"
          id="activo-checkbox"
        />
        <label htmlFor="activo-checkbox">Producto Activo</label>
      </div>

      {error && <p className="form-error">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="form-boton"
      >
        {isSubmitting ? 'Agregando...' : 'Agregar Producto'}
      </button>
    </form>
  );
}