import React, { useState } from 'react';

function Buscador({ datos }) {
  const [query, setQuery] = useState('');

  const normalizar = (texto) =>
    texto.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

  const resultados = datos.filter((item) =>
    normalizar(item.titulo).startsWith(normalizar(query))
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Buscar reporte..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {resultados.map((item, index) => (
          <li key={index}>{item.titulo}</li>
        ))}
      </ul>
    </div>
  );
}

export default Buscador;