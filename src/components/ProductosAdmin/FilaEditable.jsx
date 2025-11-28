import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';

const schema = yup.object().shape({
  nombre: yup.string().required('El nombre es obligatorio'),
  descripcion: yup.string().required('La descripción es obligatoria'),
  precio: yup
    .number()
    .typeError('Debe ser un número')
    .required('El precio es obligatorio')
    .positive('Debe ser un número positivo'),
  stock: yup
    .number()
    .typeError('Debe ser un número')
    .min(0, 'El stock no puede ser negativo'),
  activo: yup.boolean()
});

export default function FilaEditable({ producto, onCancel, onSave }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock,
      activo: producto.activo
    },
    resolver: yupResolver(schema)
  });

  const guardar = async (data) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(
        `http://localhost:5000/api/productos/productos-mysql/${producto.id}`,
        data,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        }
      );
      console.log('✅ Producto actualizado:', res.data);
      onSave(res.data);
    } catch (err) {
      console.error('❌ Error al actualizar producto:', err.response?.data || err.message);
      alert('Hubo un problema al guardar los cambios. Intenta nuevamente.');
    }
  };

  return (
    <tr className="bg-yellow-50 text-sm">
      <td className="p-3 border">
        <input
          {...register('nombre')}
          className={`border px-2 py-1 w-full rounded ${
            errors.nombre ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Nombre"
        />
        {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre.message}</p>}
      </td>

      <td className="p-3 border">
        <input
          {...register('descripcion')}
          className={`border px-2 py-1 w-full rounded ${
            errors.descripcion ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Descripción"
        />
        {errors.descripcion && (
          <p className="text-red-500 text-xs mt-1">{errors.descripcion.message}</p>
        )}
      </td>

      <td className="p-3 border">
        <input
          type="number"
          {...register('precio')}
          className={`border px-2 py-1 w-full rounded ${
            errors.precio ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Precio"
        />
        {errors.precio && <p className="text-red-500 text-xs mt-1">{errors.precio.message}</p>}
      </td>

      <td className="p-3 border">
        <input
          type="number"
          {...register('stock')}
          className={`border px-2 py-1 w-full rounded ${
            errors.stock ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Stock"
        />
        {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock.message}</p>}
      </td>

      <td className="p-3 border text-center">
        <label className="flex items-center justify-center space-x-2">
          <input type="checkbox" {...register('activo')} />
          <span className="text-sm">Activo</span>
        </label>
      </td>

      <td className="p-3 border space-x-2">
        <button
          onClick={handleSubmit(guardar)}
          disabled={isSubmitting}
          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
        >
          Guardar
        </button>
        <button
          onClick={onCancel}
          className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500 transition"
        >
          Cancelar
        </button>
      </td>
    </tr>
  );
}